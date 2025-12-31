window.config = {
  routerBasename: '/',
  showStudyList: true,
  extensions: [],
  modes: [],
  whiteLabeling: {
    createLogoComponentFn: function(React) {
      return React.createElement(
        'a',
        {
          target: '_self',
          rel: 'noopener noreferrer',
          className: 'text-purple-600 line-through',
          href: '/',
        },
        React.createElement('img', {
          src: './flexview.svg',
          style: { height: '24px' },
        })
      );
    },
  },
  dataSources: [
    {
      friendlyName: 'Orthanc Server',
      namespace: '@ohif/extension-default.dataSourcesModule.dicomweb',
      sourceName: 'dicomweb',
      configuration: {
        name: 'Orthanc',
        wadoUriRoot: 'http://viewer2.deeplookmedical.net/pacs/wado',
        qidoRoot: 'http://viewer2.deeplookmedical.net/pacs/dicom-web',
        wadoRoot: 'http://viewer2.deeplookmedical.net/pacs/dicom-web',
        qidoSupportsIncludeField: false,
        imageRendering: 'wadors',
        thumbnailRendering: 'wadors',
      },
    },
  ],
  defaultDataSourceName: 'dicomweb',
};
