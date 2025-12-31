const hangingProtocolName = 'mammogram';

const mgProtocol = {
  id: 'MG',
  locked: false,
  hasUpdatedPriorsInformation: false,
  name: 'MG',
  createdDate: '2021-02-23T18:32:42.849Z',
  modifiedDate: '2021-02-23T18:32:42.849Z',
  availableTo: {},
  editableBy: {},
  protocolMatchingRules: [
    {
      id: 'wauZK2QNEfDPwcAQo',
      weight: 1,
      attribute: 'StudyInstanceUID',
      constraint: {
        equals: {
          value: '2.16.840.1.114151.4.666.39421.6592.8997625',
        },
      },
      required: true,
    },
  ],
  stages: [
    {
      id: 'hYbmMy3b7pz7GLiaT',
      name: 'oneByTwo',
      viewportStructure: {
        type: 'grid',
        properties: {
          rows: 1,
          columns: 2,
        },
      },
      displaySets: [
        {
          id: 'displaySet1',
          imageMatchingRules: [
            {
              id: 'wauZK2QNEfDPwcAQo',
              weight: 1,
              attribute: 'ClinicalView',
              constraint: {
                equals: {
                  value: 'LCC',
                },
              },
            },
          ],
          seriesMatchingRules: [
            {
              id: 'vSjk7NCYjtdS3XZAw',
              weight: 1,
              attribute: 'Modality',
              constraint: {
                equals: {
                  value: 'MG',
                },
              },
              required: true,
            },
          ],
        },
      ],
      viewports: [
        {
          viewportSettings: [
            {
              options: {
                voi: {
                  windowWidth: 500,
                  windowCenter: 500,
                },
              },
              commandName: '',
              // Type can be viewport or prop
              // viewport:  It is most suited for settings that
              // should be applied before the first render
              // prop: It is the type of command that can be applied
              // after the image render, such as tool activations.
              type: 'viewport',
            },
          ],
          imageMatchingRules: [
            {
              id: 'wauZK2QNEfDPwcAQo',
              weight: 1,
              attribute: 'ClinicalView',
              constraint: {
                equals: {
                  value: 'LCC',
                },
              },
            },
          ],
          seriesMatchingRules: [
            {
              id: 'vSjk7NCYjtdS3XZAw',
              weight: 1,
              attribute: 'Modality',
              constraint: {
                equals: {
                  value: 'MG',
                },
              },
              required: true,
            },
          ],
          studyMatchingRules: [],
        },
        {
          viewportSettings: [
            {
              options: {
                invert: true,
              },
              commandName: '',
              type: 'viewport',
            },
          ],
          imageMatchingRules: [],
          seriesMatchingRules: [
            {
              id: 'GPEYqFLv2dwzCM322',
              weight: 1,
              attribute: 'SeriesNumber',
              constraint: {
                equals: {
                  value: '1',
                },
              },
              required: false,
            },
          ],
          studyMatchingRules: [],
        },
        {
          viewportSettings: [
            {
              options: {
                invert: true,
              },
              commandName: '',
              type: 'viewport',
            },
          ],
          imageMatchingRules: [],
          seriesMatchingRules: [
            {
              id: 'GPEYqFLv2dwzCM322',
              weight: 1,
              attribute: 'SeriesNumber',
              constraint: {
                equals: {
                  value: '6',
                },
              },
              required: false,
            },
          ],
          studyMatchingRules: [],
        },
        {
          viewportSettings: [
            {
              options: {
                invert: true,
              },
              commandName: '',
              type: 'viewport',
            },
          ],
          imageMatchingRules: [],
          seriesMatchingRules: [
            {
              id: 'GPEYqFLv2dwzCM322',
              weight: 1,
              attribute: 'SeriesDescription',
              constraint: {
                contains: {
                  value: 'Corrected',
                },
              },
              required: false,
            },
            {
              id: 'GPEYqFLv2dwzCM322',
              weight: 2,
              attribute: 'SeriesDescription',
              constraint: {
                doesNotContain: {
                  value: 'Uncorrected',
                },
              },
              required: false,
            },
          ],
          studyMatchingRules: [],
        },
      ],
      createdDate: '2021-02-23T18:32:42.850Z',
    },
  ],
  numberOfPriorsReferenced: 0,
};

const testProtocol = {
  id: 'MG',
  locked: false,
  hasUpdatedPriorsInformation: false,
  name: 'MG',
  createdDate: '2021-02-23T18:32:42.849Z',
  modifiedDate: '2021-02-23T18:32:42.849Z',
  protocolMatchingRules: [
    {
      id: 'GPEYqFLv2dwzCM322',
      weight: 1,
      attribute: 'StudyInstanceUID',
      constraint: {
        equals: {
          value:
            '1.3.6.1.4.1.5962.99.1.2280943358.716200484.1363785608958.364.0',
        },
      },
      required: true,
    },
  ],
  stages: [
    {
      id: 'hYbmMy3b7pz7GLiaT',
      name: 'testingstage',
      viewportStructure: {
        type: 'grid',
        properties: {
          rows: 1,
          columns: 2,
        },
      },
      displaySets: [
        {
          id: 'displaySet1',
          imageMatchingRules: [],
          seriesMatchingRules: [
            {
              id: 'GPEYqFLv2dwzCM322',
              weight: 1,
              attribute: 'ProtocolName',
              constraint: {
                equals: {
                  value: 'L MLO',
                },
              },
              required: true,
            },
          ],
          studyMatchingRules: [],
        },
      ],
      viewports: [
        {
          viewportSettings: [
            {
              options: {
                invert: true,
              },
              commandName: '',
              type: 'viewport',
            },
          ],
          imageMatchingRules: [],
          seriesMatchingRules: [
            {
              id: 'GPEYqFLv2dwzCM322',
              weight: 1,
              attribute: 'ProtocolName',
              constraint: {
                equals: {
                  value: 'R CC',
                },
              },
              required: true,
            },
          ],
          studyMatchingRules: [],
          displaySets: [
            {
              id: 'displaySet1',
            },
          ],
        },
      ],
    },
  ],
};

const deafultProtocol = {
  id: 'defaultProtocol',
  locked: true,
  hasUpdatedPriorsInformation: false,
  name: 'Default',
  createdDate: '2021-02-23T19:22:08.894Z',
  modifiedDate: '2021-02-23T19:22:08.894Z',
  availableTo: {},
  editableBy: {},
  protocolMatchingRules: [],
  toolGroupIds: ['default'],
  stages: [
    {
      id: 'hYbmMy3b7pz7GLiaT',
      name: 'default',
      viewportStructure: {
        type: 'grid',
        properties: {
          rows: 1,
          columns: 4,
          viewportOptions: [
            {
              x: 0,
              y: 0,
              width: 1 / 4,
              height: 1,
            },
            {
              x: 1 / 4,
              y: 0,
              width: 3 / 4,
              height: 1,
            },
          ],
        },
      },
      displaySets: [
        {
          id: 'displaySet',
          imageMatchingRules: [],
          seriesMatchingRules: [],
          studyMatchingRules: [],
        },
      ],
      viewports: [
        {
          viewportOptions: {
            viewportId: 'ctAxial',
            viewportType: 'stack',
            background: [0, 0, 0],
            orientation: 'AXIAL',
            toolGroupId: 'default',
          },
          displaySets: [
            {
              id: 'ctDisplaySet',
            },
          ],
        },
        {
          viewportOptions: {
            viewportId: 'ptAxial',
            viewportType: 'stack',
            background: [1, 1, 1],
            orientation: 'AXIAL',
            toolGroupId: 'default',
          },
          displaySets: [
            {
              options: {
                voi: {
                  windowWidth: 5,
                  windowCenter: 2.5,
                },
                voiInverted: true,
              },
              id: 'ptACDisplaySet',
            },
          ],
        },
      ],
      createdDate: '2021-02-23T18:32:42.850Z',
    },
  ],
  numberOfPriorsReferenced: -1,
};

const breastProtocol = {
  id: 'MGBreastScreening',
  hasUpdatedPriorsInformation: false,
  name: 'Mammography Breast Screening',
  availableTo: {},
  editableBy: {},
  protocolMatchingRules: [
    {
      id: 'Mammography',
      weight: 150,
      attribute: 'StudyInstanceUID',
      constraint: {
        equals: {
          value: '2.16.840.1.114151.4.666.39421.6592.8997625',
        },
      },
      required: true,
    },
  ],
  toolGroupIds: ['default'],
  stages: [
    {
      id: 'hYbmMy3b7pz7GLiaT',
      name: 'default',
      viewportStructure: { type: 'grid', properties: { rows: 2, columns: 2 } },
      displaySets: [
        {
          id: 'LCC',
          seriesMatchingRules: [
            // {
            //   weight: 1,
            //   attribute: 'ViewCode',
            //   constraint: { contains: 'SCT:399162004' },
            // },
            {
              weight: 10,
              attribute: 'PatientOrientation',
              constraint: { contains: 'L' },
              required: true,
            },
          ],
        },
        {
          id: 'RCC',
          seriesMatchingRules: [
            {
              weight: 10,
              attribute: 'ViewCode',
              constraint: { contains: 'SCT:399162004' },
              required: true,
            },
            {
              weight: 10,
              attribute: 'PatientOrientation',
              constraint: { contains: 'R' },
              required: true,
            },
          ],
        },
        {
          id: 'LMLO',
          seriesMatchingRules: [
            {
              weight: 10,
              attribute: 'ViewCode',
              constraint: { contains: 'SCT:399368009' },
              required: true,
            },
            {
              weight: 10,
              attribute: 'PatientOrientation',
              constraint: { contains: 'L' },
              required: true,
            },
          ],
          studyMatchingRules: [],
        },
        {
          id: 'RMLO',
          seriesMatchingRules: [
            {
              weight: 10,
              attribute: 'ViewCode',
              constraint: { contains: 'SCT:399368009' },
              required: true,
            },
            {
              weight: 10,
              attribute: 'PatientOrientation',
              constraint: { contains: 'R' },
              required: true,
            },
          ],
          studyMatchingRules: [],
        },
      ],
      viewports: [
        {
          viewportOptions: {
            toolGroupId: 'default',
            background: [127, 0, 127],
            syncGroups: [
              {
                type: 'initialZoomPan',
                options: { imageCanvasPoint: [1, 0, 1, 0] },
              },
            ],
          },
          displaySets: [{ id: 'RCC' }],
        },
        {
          viewportOptions: {
            toolGroupId: 'default',
            background: [127, 127, 0],
            syncGroups: [
              {
                type: 'initialZoomPan',
                options: { imageCanvasPoint: [0, 0, 0, 0] },
              },
            ],
          },
          displaySets: [{ id: 'LCC' }],
        },
        {
          viewportOptions: {
            toolGroupId: 'default',
            background: [0, 0, 127],
            syncGroups: [
              {
                type: 'initialZoomPan',
                options: { imageCanvasPoint: [1, 1, 1, 1] },
              },
            ],
          },
          displaySets: [{ id: 'RMLO' }],
        },
        {
          viewportOptions: {
            toolGroupId: 'default',
            background: [0, 127, 0],
            syncGroups: [
              {
                type: 'initialZoomPan',
                options: { imageCanvasPoint: [0, 1, 0, 1] },
              },
            ],
          },
          displaySets: [{ id: 'LMLO' }],
        },
      ],
    },
  ],
  numberOfPriorsReferenced: -1,
};

function getHangingProtocolModule(props) {
  console.log(
    'inside custom hanging protocol>>>>>>>>>>>>>>>>>>>>>>>>>>>',
    props
  );

  return [
    {
      name: hangingProtocolName,
      protocols: [deafultProtocol],
    },
  ];
}

export default getHangingProtocolModule;
