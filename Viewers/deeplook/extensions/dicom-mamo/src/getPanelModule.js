import {
  PanelStudyBrowserTracking,
  PanelMeasurementTableTracking,
} from '../../../../extensions/measurement-tracking/src/panels';
// './panels';
import HangingProtocolComponent from './Panels';

// TODO:
// - No loading UI exists yet
// - cancel promises when component is destroyed
// - show errors in UI for thumbnails if promise fails
function getPanelModule({
  commandsManager,
  extensionManager,
  servicesManager,
}) {
  return [
    {
      name: 'seriesList',
      iconName: 'group-layers',
      iconLabel: 'Studietts',
      label: 'Studiesfff',
      component: PanelStudyBrowserTracking.bind(null, {
        commandsManager,
        extensionManager,
        servicesManager,
      }),
    },
    {
      name: 'trackedMeasurements',
      iconName: 'list-bullets',
      iconLabel: 'Measure',
      label: 'Measurements',
      component: PanelMeasurementTableTracking.bind(null, {
        commandsManager,
        extensionManager,
        servicesManager,
      }),
    },
    {
      name: 'hangingStacks',
      iconName: 'tool-stack-scroll',
      iconLabel: 'Hanging Protocol',
      label: 'Hanging Protocol',
      component: HangingProtocolComponent.bind(null, {
        commandsManager,
        extensionManager,
        servicesManager,
      }),
    },
  ];
}

export default getPanelModule;
