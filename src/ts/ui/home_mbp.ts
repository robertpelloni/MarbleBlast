import { state } from "../state";
import { HomeScreen } from "./home";
import { Menu } from "./menu";
import { MbpMenu } from "./menu_mbp";

export class MbpHomeScreen extends HomeScreen {
	onlineButton: HTMLImageElement;

	initProperties() {
		this.div = document.querySelector('#mbp-home-screen');
		this.playButton = document.querySelector('#mbp-home-play');
		this.optionsButton = document.querySelector('#mbp-home-options');
		this.helpButton = document.querySelector('#mbp-home-help');
		this.exitButton = document.querySelector('#mbp-home-quit');

		this.showChangelogButton = document.querySelector('#mbp-show-changelog');
		this.changelogContainer = document.querySelector('#mbp-changelog');
		this.changelogBackButton = document.querySelector('#mbp-changelog-back');
		this.changelogContent = document.querySelector('#mbp-changelog-content');
		this.version = document.querySelector('#mbp-version');

		this.playSrc = 'menu/play';
		this.optionsSrc = 'menu/options';
		this.helpSrc = 'menu/help';
		this.exitSrc = 'menu/quit';
		this.showChangelogSrc = 'menu/changelog';
		this.changelogBackSrc = 'motd/ok';
	}

	constructor(menu: Menu) {
		super(menu);

		this.onlineButton = document.querySelector('#mbp-home-online') as HTMLImageElement;
		// Honest dead-button fix (UNVERIFIED behavior): Online has no backend yet, so explain instead of silent no-op. Labels stay HTML-owned.
		if (this.onlineButton.tabIndex < 0) this.onlineButton.tabIndex = 0;
		if (!this.onlineButton.hasAttribute('role')) this.onlineButton.setAttribute('role', 'button');
		const onlineUnavailable = () => state.menu.showAlertPopup('Online', 'Online play is not available yet.');
		this.onlineButton.addEventListener('click', onlineUnavailable);
		this.onlineButton.addEventListener('keydown', (e: KeyboardEvent) => {
			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				onlineUnavailable();
			}
		});
	}

	show() {
		super.show();
		state.menu.backgroundImage.src = (state.menu as MbpMenu).homeBg;
	}
}