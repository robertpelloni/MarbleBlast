import { state } from "../state";
import { StorageManager } from "../storage";
import { Util } from "../util";
import { Menu } from "./menu";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import OptionsUI from "./svelte/OptionsUI.svelte";

export const buttonToDisplayNameMbg: Record<keyof typeof StorageManager.data.settings.gameButtonMapping, string> = {
	up: 'Move Forward',
	down: 'Move Backward',
	left: 'Move Left',
	right: 'Move Right',
	use: 'Use PowerUp',
	jump: 'Jump',
	cameraUp: 'Rotate Camera Up',
	cameraDown: 'Rotate Camera Down',
	cameraLeft: 'Rotate Camera Left',
	cameraRight: 'Rotate Camera Right',
	freeLook: 'Free Look',
	restart: 'Restart',
	blast: 'Use Blast',
	use2: 'Alt. Use PowerUp',
	lookUp: 'Look Up',
	lookDown: 'Look Down'
};
export const buttonToDisplayNameMbp: Record<keyof typeof StorageManager.data.settings.gameButtonMapping, string> = {
	up: 'Move Forward',
	down: 'Move Backward',
	left: 'Move Left',
	right: 'Move Right',
	use: 'Use PowerUp',
	jump: 'Jump',
	cameraUp: 'Look Up',
	cameraDown: 'Look Down',
	cameraLeft: 'Look Left',
	cameraRight: 'Look Right',
	freeLook: 'Free Look',
	restart: 'Respawn',
	blast: 'Use Blast',
	use2: 'Alt. Use PowerUp',
	lookUp: 'Look Up',
	lookDown: 'Look Down'
};

export abstract class OptionsScreen {
	menu: Menu;
	div: HTMLDivElement;
	keyListener?: (e: KeyboardEvent) => void;
	mouseListener?: (e: MouseEvent) => void;
	homeButton: HTMLImageElement;
	homeButtonSrc: string;

	/** Stores the button that's currently being rebound. */
	currentlyRebinding: keyof typeof StorageManager.data.settings.gameButtonMapping = null;
	/** Specifies if we are rebinding a gamepad rather than a keyboard mapping */
	currentlyRebindingGamepad = false;
	/** Stores the value that we currently want to rebind to. */
	rebindValue: string = null;
	rebindDialog: HTMLDivElement;
	rebindConfirm: HTMLDivElement;
	rebindConfirmYes: HTMLImageElement;
	rebindConfirmNo: HTMLImageElement;
	rebindConfirmYesSrc: string;
	rebindConfirmNoSrc: string;

	rebindConfirmWarningEnding = `Do you want to undo this<br>mapping?`;

	constructor(menu: Menu) {
		this.menu = menu;






		(this as any).svelteComponent = new OptionsUI({
			target: document.body,
			props: {
				StorageManager,
				modification: state.modification,
				hideOptions: () => {
					this.hide();
					menu.home.show();
				},
				changeKeybinding: (key: string, isGamepad: boolean) => this.changeKeybinding(key as any, isGamepad),
				formatKeybinding: (key: string) => this.formatKeybinding(key as any),
				formatGamepadKeybindingForButton: (key: string) => this.formatGamepadKeybindingForButton(key as any),
				onPickMarbleTexture: async () => {
					await this.showMarbleTexturePicker();
					this.updateMarbleTextureState();
				},
				hasMarbleTexture: false,
				onClearMarbleTexture: () => {
					StorageManager.databaseDelete('keyvalue', 'marbleTexture');
					this.updateMarbleTextureState();
				},
				onRefresh: () => location.reload(),

				rebindState: {
					isRebinding: false,
					hasConflict: false,
					rebindText: '',
					conflictText: '',
					warningEnding: 'Rebind anyway?'
				},
				cancelRebind: () => {
					this.currentlyRebinding = null;
					this.rebindValue = null;
					this.updateRebindState(false, false, '', '');
				},
				confirmRebind: () => {
					if (this.currentlyRebindingGamepad) {
						this.setGamepadKeybinding(this.currentlyRebinding, this.rebindValue, true);
					} else {
						this.setKeybinding(this.currentlyRebinding, this.rebindValue, true);
					}
				},
				declineRebind: () => {
					this.currentlyRebinding = null;
					this.rebindValue = null;
					this.updateRebindState(false, false, '', '');
				}
			}
		});

		(this as any).svelteComponent.$on('audioUpdate', () => {
			if ((window as any).mainAudioManager) (window as any).mainAudioManager.updateVolumes();
		});

		// Global listener for ESC to cancel rebinding

	}

	handleRebindInput(value: string) {
		if (!this.currentlyRebinding || this.currentlyRebindingGamepad || this.rebindValue || (this as any).svelteComponent?.rebindState?.hasConflict) return;

		if (value === 'Escape') {
			this.currentlyRebinding = null;
			this.updateRebindState(false, false, '', '');
			return;
		}

		this.setKeybinding(this.currentlyRebinding, value);
	}

	async updateMarbleTextureState() {
		if ((this as any).svelteComponent) {
			let count = await StorageManager.databaseCount('keyvalue', 'marbleTexture');
			(this as any).svelteComponent.$set({ hasMarbleTexture: count > 0 });
		}
	}

	updateRebindState(isRebinding: boolean, hasConflict: boolean, rebindText: string, conflictText: string) {
		if ((this as any).svelteComponent) {
			(this as any).svelteComponent.$set({
				rebindState: {
					isRebinding,
					hasConflict,
					rebindText,
					conflictText,
					warningEnding: 'Rebind anyway?'
				}
			});
		}
	}


	abstract initProperties(): void;

	async init() {}

	show() {
		this.updateMarbleTextureState();
		if ((this as any).svelteComponent) (this as any).svelteComponent.$set({ visible: true });

		this.keyListener = (e: KeyboardEvent) => this.handleRebindInput(e.code);
		this.mouseListener = (e: MouseEvent) => this.handleRebindInput('mouse' + e.button);

		window.addEventListener('keydown', this.keyListener);
		window.addEventListener('mousedown', this.mouseListener);
	}

	hide() {
		if ((this as any).svelteComponent) (this as any).svelteComponent.$set({ visible: false });

		if (this.keyListener) window.removeEventListener('keydown', this.keyListener);
		if (this.mouseListener) window.removeEventListener('mousedown', this.mouseListener);
	}

	refreshKeybindings() {
		if ((this as any).svelteComponent) {
			(this as any).svelteComponent.$set({ settings: StorageManager.data.settings });
		}
	}

	/** Re-renders dynamic keybinding elements using a lightweight event-driven template approach */
	renderReactiveKeybindings(container: HTMLElement, mappingSource: any, isGamepad: boolean) {
		// Used by sub-classes to bind state changes safely.
	}

	/** Re-renders dynamic keybinding elements using a lightweight event-driven template approach */

	/** Returns a nice string representation of the key that a button is bound to. */
	formatKeybinding(button: keyof typeof StorageManager.data.settings.gameButtonMapping) {
		let code = StorageManager.data.settings.gameButtonMapping[button as keyof typeof StorageManager.data.settings.gameButtonMapping];
		if (typeof code !== 'string' || !code) return 'None'; // Stale stored mappings may lack newer actions; never throw on render
		let str = Util.getKeyForButtonCode(code);
		if (str.startsWith('the')) return str.slice(str.indexOf(' ') + 1, str.lastIndexOf(' ')); // If the string starts with 'the', then it's a mouse button, and we clean it up by only keeping the middle part (dropping 'the' and 'button')
		else return str;
	}

	formatGamepadKeybindingForButton(button: keyof typeof StorageManager.data.settings.gameButtonMapping) {
		for (let i = 0; i < StorageManager.data.settings.gamepadButtonMapping.length; i++) {
			if (StorageManager.data.settings.gamepadButtonMapping[i] === button) {
				return this.formatGamepadKeybinding('gamepadButton' + i);
			}
		}
		for (let i = 0; i < StorageManager.data.settings.gamepadAxisMapping.length; i++) {
			// Because axis are analog and can be split into positive/negative signs, check both
			if (StorageManager.data.settings.gamepadAxisMapping[i] === button + 'Positive') {
				return this.formatGamepadKeybinding('axis' + i + 'sign1');
			}
			if (StorageManager.data.settings.gamepadAxisMapping[i] === button + 'Negative') {
				return this.formatGamepadKeybinding('axis' + i + 'sign-1');
			}
			if (StorageManager.data.settings.gamepadAxisMapping[i] === button) {
				return this.formatGamepadKeybinding('axis' + i + 'sign1');
			}
		}
		return 'None';
	}

	formatGamepadKeybinding(value: string) {
		if (!value) return 'None';
		if (value.startsWith('gamepadButton')) {
			let index = value.replace('gamepadButton', '');
			let mapping: Record<string, string> = {
				'0': 'A / Cross',
				'1': 'B / Circle',
				'2': 'X / Square',
				'3': 'Y / Triangle',
				'4': 'L1',
				'5': 'R1',
				'6': 'L2',
				'7': 'R2',
				'8': 'Select / Share',
				'9': 'Start / Options',
				'10': 'L3',
				'11': 'R3',
				'12': 'D-Pad Up',
				'13': 'D-Pad Down',
				'14': 'D-Pad Left',
				'15': 'D-Pad Right',
				'16': 'Home / Guide',
				'17': 'Capture'
			};
			return mapping[index] || ('Button ' + index);
		}
		if (value.startsWith('axis')) {
			return value;
		}
		return 'None';
	}

	/** Starts the rebinding process and shows a dialog. */
	changeKeybinding(button: keyof typeof StorageManager.data.settings.gameButtonMapping, isGamepad = false) {
		if (Util.isTouchDevice) return; // Don't

		let map = (state.modification === 'gold')? buttonToDisplayNameMbg : buttonToDisplayNameMbp;

		this.updateRebindState(true, false, `Press a new ${isGamepad ? 'gamepad button/axis' : 'key or mouse button'} for<br>"${map[button]}"`.replace(/<br>/g, ' '), '');
		this.currentlyRebinding = button;
		this.currentlyRebindingGamepad = isGamepad;

		if (isGamepad) {
			this.pollGamepadForRebind();
		}
	}

	pollGamepadForRebind() {
		if (!this.currentlyRebinding || !this.currentlyRebindingGamepad || this.rebindValue) return;

		let gamepads = navigator.getGamepads ? navigator.getGamepads() : [];
		for (let g = 0; g < gamepads.length; g++) {
			let pad = gamepads[g];
			if (!pad) continue;

			// Check buttons
			for (let i = 0; i < pad.buttons.length; i++) {
				if (pad.buttons[i].value > 0.5) {
					// Ignore L2/R2 resting triggers
					if (i === 6 || i === 7) continue;
					this.setGamepadKeybinding(this.currentlyRebinding, 'gamepadButton' + i);
					return;
				}
			}

			// Check axes
			for (let i = 0; i < pad.axes.length; i++) {
				if (Math.abs(pad.axes[i]) > 0.5) {
					let sign = pad.axes[i] > 0 ? 1 : -1;
					this.setGamepadKeybinding(this.currentlyRebinding, 'axis' + i + 'sign' + sign);
					return;
				}
			}
		}

		requestAnimationFrame(() => this.pollGamepadForRebind());
	}

	setGamepadKeybinding(button: keyof typeof StorageManager.data.settings.gameButtonMapping, value: string, force = false) {
		let map = (state.modification === 'gold')? buttonToDisplayNameMbg : buttonToDisplayNameMbp;

		// Note: Gamepad binding has a completely different logic since gameButtonMapping isn't populated here.
		// For MVP, we will directly assign it unless there's a conflict.
		// Let's check for conflicts.
		let conflict = '';
		if (value.startsWith('gamepadButton')) {
			let btnIndex = parseInt(value.replace('gamepadButton', ''));
			conflict = StorageManager.data.settings.gamepadButtonMapping[btnIndex];
		}
		// (Skipping complex axis mapping checking for simplicity in this port version unless we build an axis mapping index)

		if (!force && conflict && conflict !== button && conflict !== '') {
			let conflictKey = conflict as keyof typeof StorageManager.data.settings.gameButtonMapping;


			this.updateRebindState(true, true, '', `"${this.formatGamepadKeybinding(value)}" is already bound to "${map[conflictKey]}"!<br>` + this.rebindConfirmWarningEnding);
			this.rebindValue = value;
			return;
		}

		// Simply store the keybind.
		if (value.startsWith('gamepadButton')) {
			// Wipe old occurrences
			for(let i = 0; i < StorageManager.data.settings.gamepadButtonMapping.length; i++) {
				if (StorageManager.data.settings.gamepadButtonMapping[i] === button) {
					StorageManager.data.settings.gamepadButtonMapping[i] = '';
				}
			}
			let btnIndex = parseInt(value.replace('gamepadButton', ''));
			StorageManager.data.settings.gamepadButtonMapping[btnIndex] = button;
		} else if (value.startsWith('axis')) {
			let axisIndex = parseInt(value.substring(4, 5));
			let sign = value.includes('sign-1') ? -1 : 1;

			// Wipe old occurrences
			for(let i = 0; i < StorageManager.data.settings.gamepadAxisMapping.length; i++) {
				if (StorageManager.data.settings.gamepadAxisMapping[i] === button + (sign === 1 ? 'Positive' : 'Negative')) {
					StorageManager.data.settings.gamepadAxisMapping[i] = '';
				}
				if (StorageManager.data.settings.gamepadAxisMapping[i] === button) {
					StorageManager.data.settings.gamepadAxisMapping[i] = '';
				}
			}

			// For analog axes, cameraX, cameraY, marbleX, marbleY are special strings that map 1:1,
			// but we can map up/down/left/right by appending 'Positive' or 'Negative'.
			let bindingStr = button;
			if (button === 'up' || button === 'cameraUp' || button === 'left' || button === 'cameraLeft') {
				bindingStr += sign === 1 ? 'Positive' : 'Negative';
			} else if (button === 'down' || button === 'cameraDown' || button === 'right' || button === 'cameraRight') {
				bindingStr += sign === 1 ? 'Positive' : 'Negative';
			}

			StorageManager.data.settings.gamepadAxisMapping[axisIndex] = bindingStr;
		}

		StorageManager.store();
		this.currentlyRebinding = null;
		this.currentlyRebindingGamepad = false;

		this.refreshKeybindings();
	}

	/** Updates the binding for a given button. */
	setKeybinding(button: keyof typeof StorageManager.data.settings.gameButtonMapping, value: string, force = false) {
		let map = (state.modification === 'gold')? buttonToDisplayNameMbg : buttonToDisplayNameMbp;

		// Check for collisions with other bindings
		for (let key in StorageManager.data.settings.gameButtonMapping) {
			let typedKey = key as keyof typeof StorageManager.data.settings.gameButtonMapping;
			let otherValue = StorageManager.data.settings.gameButtonMapping[typedKey];

			if (!force && otherValue === value && typedKey !== button) {
				// We found another binding that binds to the same key, bring up the conflict dialog.


				this.updateRebindState(true, true, '', `"${this.formatKeybinding(typedKey)}" is already bound to "${map[typedKey]}"!<br>` + this.rebindConfirmWarningEnding);
				this.rebindValue = value;

				return;
			}
		}

		// Simply store the keybind.
		StorageManager.data.settings.gameButtonMapping[button] = value;
		StorageManager.store();
		this.currentlyRebinding = null;

		this.refreshKeybindings();
	}

	showMarbleTexturePicker() {
		return new Promise<void>(resolve => {
			// Show an image picker
			let fileInput = document.createElement('input');
			fileInput.setAttribute('type', 'file');
			fileInput.setAttribute('accept', "image/x-png,image/gif,image/jpeg");

			fileInput.onchange = async () => {
				let file = fileInput.files[0];
				await StorageManager.databasePut('keyvalue', file, 'marbleTexture'); // Store the Blob in the IndexedDB
				resolve();
			};
			fileInput.click();
		});
	}
}