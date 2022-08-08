const getControlPanelView = () => {
  return `
    <div class="control-panel">
      <div class="control-panel__item">
        <input type="text" id="createNameInput">
        <input type="color" id="createColorInput">
        <button class="btn" id="btnCreate">Create</button>
      </div>
      <div class="control-panel__item">
        <input type="text" id="updateNameInput">
        <input type="color" id="updateColorInput">
        <button class="btn" id="btnUpdate">Update</button>
      </div>
    </div>
  `;
};

export default getControlPanelView;
