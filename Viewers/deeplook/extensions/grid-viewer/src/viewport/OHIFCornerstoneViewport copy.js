import React, { useEffect, useState, useRef } from 'react';
import PropTypes from 'prop-types';
import cornerstone from 'cornerstone-core';
import cornerstoneTools from 'cornerstone-tools';
import CornerstoneViewport from 'react-cornerstone-viewport';
import OHIF from '@ohif/core';
import { useCine, useViewportGrid } from '@ohif/ui';

import ViewportLoadingIndicator from '@ohif/extension-cornerstone/src/ViewportLoadingIndicator';
import setCornerstoneMeasurementActive from '@ohif/extension-cornerstone/src/_shared/setCornerstoneMeasurementActive';
import setActiveAndPassiveToolsForElement from '@ohif/extension-cornerstone/src/_shared/setActiveAndPassiveToolsForElement';
import getTools from '@ohif/extension-cornerstone/src/_shared/getTools';

import ViewportOverlay from '@ohif/extension-cornerstone/src/ViewportOverlay';

const scrollToIndex = cornerstoneTools.importInternal('util/scrollToIndex');

const BaseAnnotationTool = cornerstoneTools.importInternal(
  'base/BaseAnnotationTool'
);

const { StackManager } = OHIF.utils;

function OHIFCornerstoneViewport({
  children,
  dataSource,
  displaySet,
  onElementEnabled,
  element,
  viewportIndex,
  servicesManager,
  commandsManager,
}) {
  const {
    ToolBarService,
    DisplaySetService,
    MeasurementService,
    HangingProtocolService,
  } = servicesManager.services;

  const [hpState, setHpState] = useState(
    {
      currentLayoutIndex: 0,
      layouts: [
        {
          id: "LCCRCC",
          images:
            [
              {
                imageLaterality: "L",
                viewPosition: "CC"
              },
              {
                imageLaterality: "R",
                viewPosition: "CC"
              }
            ]
        },
        {
          id: "LMLORMLO",
          images: [
            {
              imageLaterality: "L",
              viewPosition: "MLO"
            },
            {
              imageLaterality: "R",
              viewPosition: "MLO"
            }
          ]
        }
      ]
    }
  )

  const [currentImageIds, setCurrentImageIds] = useState([])

  const imagesArr = []
  const mapImageIdsFromDisplayset = () => {
    displaySet.images.forEach((image, index) => {
      const imageObj = {
        imageLaterality: image.ImageLaterality,
        viewPosition: image.ViewPosition,
        imageIds: [dataSource.getImageIdsForInstance({ instance: image })]
      }
      console.log("displayset", imageObj)

      imagesArr.push(imageObj)
    })
  }

  const filterImages = () => {
    const stage = [["L", "MLO"], ["R", "MLO"], ["R", "CC"], ["L", "CC"]]
    const filtered = stage.map((elem, index) => {
      const matchedImage = imagesArr.find((value) => {
        // console.log(value, "displayset", ":::::::::::::::::::::::::::::::", value.imageLaterality)
        return value.imageLaterality === elem[0] && value.viewPosition === elem[1]
      })
      return matchedImage.imageId
    })
    setCurrentImageIds(filtered);
    console.log(filtered, "displayset", "filtered")
  }

  mapImageIdsFromDisplayset();
  filterImages();
  console.log(imagesArr, "displayset")


  return (
    <div style={{
      display: "flex",
      flexDirection: "row",
      flexWrap: "wrap",
      width: "100%",
      height: "100%",
    }}>
      {imageIds.map((image, index) => (
        <div style={{
          width: "50%",
          height: "50%",
          background: "white",
        }}
          key={index}
        >
          <CornerstoneViewport
            // onElementEnabled={
            //   onElementEnabled ? onElementEnabled : defaultOnElementEnabled
            // }
            // viewportIndex={index}
            imageIds={[image]}
          // imageIdIndex={initialImageIdIndex}
          // initialViewport={displaySet.initialViewport} // from hanging protocol
          // stageChanged={stageChangedRef.current}
          // Sync resize throttle w/ sidepanel animation duration to prevent
          // seizure inducing strobe blinking effect
          // resizeRefreshRateMs={150}
          // TODO: ViewportGrid Context?
          // isActive={true} // todo
          // isStackPrefetchEnabled={true} // todo
          // isPlaying={isPlaying}
          // frameRate={frameRate}
          // isOverlayVisible={true}
          // loadingIndicatorComponent={ViewportLoadingIndicator}
          // viewportOverlayComponent={props => {
          //   return (
          //     <ViewportOverlay
          //       {...props}
          //       activeTools={ToolBarService.getActiveTools()}
          //     />
          //   );
          // }}
          />
        </div>
      ))}
    </div>

  );
}

OHIFCornerstoneViewport.propTypes = {
  displaySet: PropTypes.object,
  viewportIndex: PropTypes.number,
  dataSource: PropTypes.object,
  children: PropTypes.node,
  customProps: PropTypes.object,
  ToolBarService: PropTypes.object,
};

OHIFCornerstoneViewport.defaultProps = {
  customProps: {},
};
export default OHIFCornerstoneViewport;
