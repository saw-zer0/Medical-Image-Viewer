import { ToolbarButton } from '@ohif/ui';
import React from 'react';

const getToolbarModule = ({
  servicesManager,
  commandsManager,
  extensionManager,
}) => {
  const toolbarService = servicesManager.services.ToolBarService;
  console.log('toolbarService', toolbarService);
  return [
    {
      name: 'ohiftoggle',
      defaultComponent: (
        <div>
          <img src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" />
        </div>
      ),
      requiredConfig: [],
      optionalConfig: [],
      requiredProps: [],
      optionalProps: [],
      clickHandler: (evt, clickedBtn, btnSectionName) => {
        const { props } = clickedBtn;
        const allButtons = toolbarService.getButtons();

        const thisButton = allButtons[clickedBtn.id];
        // Set our clicked button to active
        thisButton.props.isActive = !thisButton.props.isActive;
        // Run button logic/command
        commandsManager.runCommand(props.commandName, props.commandOptions);
        // What if just toggled "content"?
        // commandName OR content?
        // Set buttons & trigger notification
        toolbarService.setButtons(allButtons);
      },
    },
  ];
};

export default getToolbarModule;
