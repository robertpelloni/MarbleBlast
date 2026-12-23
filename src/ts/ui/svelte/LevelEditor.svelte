<script>
  import { onMount, createEventDispatcher } from 'svelte';

  export let StorageManager;
  export let state;
  export let MisParser;
  export let Mission;
  export let MissionLibrary;
  export let hideEditor;
  export let serializeMission;

  let savedLevels = [];
  let selectedLevel = "";

  const dispatch = createEventDispatcher();

  /** In-game text input that avoids native prompt() so the editor stays on one UI surface. Returns trimmed text or null when empty/cancelled. */
  async function askText(heading, message, initial = "") {
    let wrapper = document.createElement('div');
    let input = document.createElement('input');
    input.type = 'text';
    input.value = initial;
    input.style.width = '90%';
    input.setAttribute('aria-label', heading);
    wrapper.appendChild(input);
    setTimeout(() => input.focus(), 50);
    await state.menu.showAlertPopup(heading, message, wrapper);
    let value = input.value.trim();
    return value ? value : null;
  }

  async function loadLevels() {
    let keys = await StorageManager.databaseGetAllKeys('keyvalue');
    savedLevels = keys.filter(k => typeof k === 'string' && k.startsWith('editorLevel_'));
  }

  onMount(() => {
    loadLevels();
  });

  async function loadSelectedLevel() {
    if (!selectedLevel) {
      state.menu.showAlertPopup("Level Editor", "Pick a saved level first.");
      return;
    }
    let misStr = await StorageManager.databaseGet('keyvalue', selectedLevel);
    if (!misStr) {
      state.menu.showAlertPopup("Level Editor", "Saved data not found for " + selectedLevel + ".");
      return;
    }
    try {
      let misFile = new MisParser(misStr).parse();
      let newMission = Mission.fromMisFile('custom/editor/' + selectedLevel, misFile);
      MissionLibrary.allMissions.push(newMission);
      state.menu.showAlertPopup("Level Editor", "Loaded mission!");
    } catch(e) {
      state.menu.showAlertPopup("Level Editor", "Failed to parse mission.");
    }
  }

  async function saveNewLevel() {
    let name = await askText("Save Level", "Enter level name:");
    if (name) {
      let misStr = serializeMission();
      await StorageManager.databasePut('keyvalue', misStr, 'editorLevel_' + name);
      loadLevels();
      let omission = misStr.match(/(\d+) non-TSStatic shape\(s\) omitted/);
      if (omission) state.menu.showAlertPopup("Level Editor", "Saved with " + omission[1] + " non-TSStatic shape(s) omitted (TSStatic-only saver).");
      else state.menu.showAlertPopup("Level Editor", "Saved level to local storage!");
    }
  }

  function importAsset() {
    let fileInput = document.createElement('input');
    fileInput.setAttribute('type', 'file');
    fileInput.setAttribute('accept', ".dts,.dif,.ogg,.wav,.jpg,.png,.jpeg");

    fileInput.onchange = async () => {
      let file = fileInput.files[0];
      if (!file) return;

      let logicalPath = await askText("Import Asset", "Enter the logical path for this asset (e.g. data/shapes/custom/my_shape.dts):", "data/custom/" + file.name);
      if (!logicalPath) return;

      await StorageManager.databasePut('keyvalue', file, 'custom_asset_' + logicalPath);
      state.menu.showAlertPopup("Level Editor", "Successfully imported " + file.name + " as " + logicalPath);
    };
    fileInput.click();
  }

  async function placeShape() {
    let path = await askText("Place Shape", "Enter shape path (e.g. data/shapes/items/gem.dts):");
    if (!path) return;
    if (!state.level) {
      state.menu.showAlertPopup("Editor Error", "You must be in a level to place shapes!");
      return;
    }

    let pos = state.level.marble.group.position.clone();
    pos.z += 2;

    let fakeElement = {
      _type: 'TSStatic',
      _name: 'CustomShape',
      _id: Math.floor(Math.random() * 100000),
      position: pos.x + ' ' + pos.y + ' ' + pos.z,
      rotation: '1 0 0 0',
      scale: '1 1 1',
      shapename: '~/data/' + path
    };

    try {
      await state.level.addTSStatic(fakeElement);
      state.menu.showAlertPopup("Success", "Spawned shape " + path + " at " + pos.toArray().map(x => x.toFixed(2)).join(', '));
    } catch(e) {
      state.menu.showAlertPopup("Editor Error", "Failed to spawn shape! Ensure the asset is cached or valid.");
    }
  }

  function exportMis() {
    let misContent = serializeMission();
    const blob = new Blob([misContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'custom_level.mis';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    let omission = misContent.match(/(\d+) non-TSStatic shape\(s\) omitted/);
    if (omission) state.menu.showAlertPopup("Level Editor", "Exported with " + omission[1] + " non-TSStatic shape(s) omitted (TSStatic-only exporter).");
    else state.menu.showAlertPopup("Level Editor", "Exported .mis successfully.");
  }


  export let visible = false;
</script>

<style>
  .editor-container {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1000;
    background-color: rgba(0, 0, 0, 0.8);
    color: white;
    font-family: sans-serif;
  }
  .header {
    text-align: center;
  }
  .home-btn {
    position: absolute;
    top: 20px;
    left: 20px;
    cursor: pointer;
  }
  .tools-panel {
    position: absolute;
    right: 20px;
    top: 100px;
    width: 300px;
    background-color: rgba(50, 50, 50, 0.9);
    padding: 10px;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .toolbar {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 10px;
  }
</style>

{#if visible}
<div class="editor-container" title="Level editor — object picking is not available yet; placement and export below still work" on:click={(e) => dispatch('clickRaycast', e)}    on:keydown={(e) => { if(e.key !== 'Enter' && e.key !== ' ') return; if (e.target && e.target.closest && e.target.closest('button,select,input,textarea,a,[role="button"]')) return; e.preventDefault(); dispatch('clickRaycast', e); }}>
  <h1 class="header" on:click|stopPropagation role="presentation" tabindex="-1">Level Editor (WIP)</h1>
  <p class="header-hint" on:click|stopPropagation role="note">Object picking needs the custom-renderer raycaster and is not available yet. Placement and export below still work.</p>

  <img src="./assets/ui/play/prev_n.png" alt="Back to home" title="Close editor and return home" role="button" tabindex="0" class="home-btn" on:click|stopPropagation={hideEditor}    on:keydown={(e) => { if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hideEditor(); } }} />

  <div class="tools-panel" on:click|stopPropagation role="region" aria-label="Saved levels and imports" tabindex="-1">
    <h3>Saved Levels</h3>
    <select bind:value={selectedLevel} size="5" aria-label="Saved editor levels" title="Pick a level saved in this browser">
      {#if savedLevels.length === 0}
        <option value="" disabled>No saved levels yet — use Save New Level</option>
      {/if}
      {#each savedLevels as level}
        <option value={level}>{level.replace('editorLevel_', '')}</option>
      {/each}
    </select>

    <button on:click={loadSelectedLevel} disabled={!selectedLevel} title={!selectedLevel ? 'Pick a saved level first' : 'Load the selected level into the library'}>Load Selected</button>
    <button on:click={saveNewLevel} title="Serialize the current level to browser storage">Save New Level</button>
    <button on:click={importAsset} title="Cache a .dts, .dif, .ogg, .wav, or image under a logical data/ path">Import Custom Asset</button>
  </div>

  <div class="toolbar" on:click|stopPropagation role="toolbar" aria-label="Editing actions" tabindex="-1">
    <button on:click={placeShape} title="Spawn a shape at the marble plus 2 units up — you must be inside a level">Place Shape (.dts)</button>
    <button on:click={exportMis} title="Download the current level as a .mis file">Export .mis</button>
  </div>
</div>

{/if}
