import {
  Button,
  Input,
  Modal,
  Select,
  SplitButton,
} from '@ohif/ui/src/components';
import React, { useState, useEffect } from 'react';
import MammoHPPanel from './panels/MammoHpPanel';

const Component = React.lazy(() => {
  return import(
    /* webpackPrefetch: true */
    './viewport/OHIFCornerstoneViewport'
    // './viewports/TrackedCornerstoneViewport'
  );
});

//////////////dlprecise code below//////////////////////

/* eslint-disable default-case */
// canvas "isPointInPath"
// object.style.cursor="crosshair"
/*global cornerstone, cornerstoneTools*/

var screenPixelMode = false;
const screenPixelModeBitmapWandH = 200;

// key:{
//   viewportId: ''
//   dlPreciseMaster: null,
//   ctx:null
//   element:
// }
let dlPreciseWrapper = null;
let dlPrecise = {};
let dlSocket = null;
const viewportKey = 'VIEWPORT';
let count = 0;
let latestActiveViewport = null;

const marginIntHeader = 4; // four ints each 4 bytes

const marginDefIntCount = 22 + 8; // 9 for keys

const marginID = 0;
const marginXOffset = 1;
const marginYOffset = 2;
const marginXYPointCount = 3;
const marginLDXStart = 4;
const marginLDYStart = 5;
const marginLDXEnd = 6;
const marginLDYEnd = 7;
const marginLLengthPixel = 8;
const marginLLengthMM = 9;
const marginSDXStart = 10;
const marginSDYStart = 11;
const marginSDXEnd = 12;
const marginSDYEnd = 13;
const marginSLengthPixel = 14;
const marginSLengthMM = 15;
const marginBoundWidth = 16;
const marginBoundHeight = 17;
const marginArea = 18;
const marginAreaMM = 19;
const marginVolume = 20;
const marginVolumeMM = 21;

const marginRatio = 22;
const marginUsedPercent = 23;
const marginNormalizedGreyscale = 24;
const marginSpiculation = 25;
const marginCentralizedDensity = 26;
const marginBalance = 27;
const marginDensity = 28;
const marginPleomorphis = 29;

const screenAllOff = 0;
const screenAllOn = 1;
const screenWHon = 2;
const screenMon = 3;
const screenOon = 4;
const screenWHandMon = 5;
const screenWHandOon = 6;
const screenMandOon = 7;

const mainIconsCount = 3;
const mainIconsWidth = 184;
const mainIconsHeight = 50;
const mainIconButtonWidth = mainIconsWidth / mainIconsCount;
const mainIconsDropDownYPosOffset = 10;
const dropDownMenuYOffset = mainIconsHeight + mainIconsDropDownYPosOffset;

const screenIconsWidth = 50;
const screenIconsHeightFour = 185;
const screenIconsHeightFive = 230;
const screenIconButtonHeight = 46;

const iconsXPosOffset = mainIconsWidth / 2;
const iconsYPosOffset = 90;

const activeDropDownButtons = null;

const DBTrans = 0;
const DSBTrans = 1;
const DSPBTrans = 2;
const DSPBKTrans = 3;
const DPBTrans = 4;
const DPBKTrans = 5;
const DBKTrans = 6;
const DSBKTrans = 7;

const setUpIconsWidth = screenIconsWidth;
const buttonGap =
  (mainIconsWidth - screenIconsWidth * mainIconsCount) / (mainIconsCount - 1);
const setupIconsXOffset = screenIconsWidth + buttonGap;

const noDropdownMenu = 0;
const screenDropdownMenu = 1;
const setupDropdownMenu = 2;
const dbDropdownMenu = 3;
const dbButtons = 0;

const minLDB3TableWidth = 380;

const incDecConstant = 0.05;
var ldb3TableDisplayCounter = 1;
const defaultMassViewWHScreenPixels = 200;
const defaultPointAndClickWHScreenPixels = 400;

const defaultMassViewWHSourcePixels = 300;
const defaultPointAndClickWHSourcePixels = 600;
const defaultScreenPixelMode = false;
const overMaxX = 99999;

const diamLineWidth = 3;
const lDiamColor = '#0fe40f';
const SDiamColor = '#ff80ff';
const massViewCircleFont = '15px Arial';
const white = '#ffffff';
const hwFont = '20px Arial';

const iconLightBlue = '#5ACCE6';
const profileNameFont = '15px Arial';
const profileDrawSpace = 5;
const profileNameHeightOffset = profileDrawSpace + 15;

const maxDLPreciseServiceTrys = 2;
let dlPreciseConnectTrys = 0;
const retryMilliSeconds = 250;

let newDLPreciseArgs = null;

let defaultDB = {
  name: 'defaultdb',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: true,
  mView: 200,
  seg: 400,
  keys: false,
  aAndV: false,
};

let mammo2D = {
  name: '2D mammo',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: false,
  mView: 250,
  seg: 500,
  keys: false,
  aAndV: false,
};

let mammo3D = {
  name: '3D mammo',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: false,
  mView: 200,
  seg: 500,
  keys: false,
  aAndV: false,
};

let breastUS = {
  name: 'breast US',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: false,
  mView: 200,
  seg: 400,
  keys: false,
  aAndV: false,
};

let brainMRI = {
  name: 'brain MRI',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: true,
  mView: 200,
  seg: 400,
  keys: false,
  aAndV: false,
};

let liverCT = {
  name: 'liver CT',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: true,
  mView: 200,
  seg: 400,
  keys: false,
  aAndV: false,
};

let liverMRI = {
  name: 'liver MRI',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: true,
  mView: 200,
  seg: 400,
  keys: false,
  aAndV: false,
};

let lungCT = {
  name: 'lung CT',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: true,
  mView: 200,
  seg: 400,
  keys: false,
  aAndV: false,
};

let lungMRI = {
  name: 'lung MRI',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: true,
  mView: 200,
  seg: 400,
  keys: false,
  aAndV: false,
};

let kidneyCT = {
  name: 'kidney CT',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: true,
  mView: 200,
  seg: 400,
  keys: false,
  aAndV: false,
};

let kidneyMRI = {
  name: 'kidney MRI',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: true,
  mView: 200,
  seg: 400,
  keys: false,
  aAndV: false,
};

let ovaryCT = {
  name: 'ovary CT',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: true,
  mView: 200,
  seg: 400,
  keys: false,
  aAndV: false,
};

let ovaryMRI = {
  name: 'ovary MRI',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: true,
  mView: 200,
  seg: 400,
  keys: false,
  aAndV: false,
};

let ovaryUS = {
  name: 'ovary US',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: true,
  mView: 200,
  seg: 400,
  keys: false,
  aAndV: false,
};

let thyroidCT = {
  name: 'thyroid CT',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: true,
  mView: 200,
  seg: 400,
  keys: false,
  aAndV: false,
};

let thyroidMRI = {
  name: 'thyroid MRI',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: true,
  mView: 200,
  seg: 400,
  keys: false,
  aAndV: false,
};

let thyroidUS = {
  name: 'thyroid US',
  diams: true,
  margin: true,
  overlay: false,
  sPixels: true,
  post: true,
  mView: 200,
  seg: 400,
  keys: false,
  aAndV: false,
};

var startingDLPreciseFromClick = false;

//////////////////////////////////////
function dlPreciseSleep(ms) {
  // can't be in class, class my fail to create, need to sleep and try gain.
  return new Promise(resolve => setTimeout(resolve, ms));
}

/////////////////barco c
function dlPreciseRetry(thisObject) {
  if (
    thisObject.activeDownloadDLPreciseService != null ||
    thisObject.connectTimer != null
  ) {
    return;
  }

  dlPreciseSleep(retryMilliSeconds);

  dlPreciseConnectTrys++;
  if (dlPreciseConnectTrys >= maxDLPreciseServiceTrys) {
    startingDLPreciseFromClick = false;
    if (thisObject != null) {
      thisObject.downloadDLPreciseService(thisObject);
    }
    return;
  }

  if (clearDLPrecise(thisObject) == false) {
    return;
  }

  if (newDLPreciseArgs == null) {
    return;
  }

  console.log('another try ' + dlPreciseConnectTrys);
  dlPrecise = new DLPrecise(
    newDLPreciseArgs.element,
    newDLPreciseArgs.screenPixelMode,
    newDLPreciseArgs.massViewWH,
    newDLPreciseArgs.pointAndClickWH,
    newDLPreciseArgs.dbIndex,
    newDLPreciseArgs.viewportId,
    newDLPreciseArgs.webSocket
  );
}
////////////////////////
function clearDLPrecise(thisObject) {
  if (startingDLPreciseFromClick == true) {
    return false;
  }

  if (thisObject != null) {
    if (typeof thisObject.destroy == 'function') {
      thisObject.destroy(thisObject);
    }
    thisObject = null;
  }
  return true;
}
//////////////////////
class DLPrecise {
  constructor(
    element,
    screenPixelMode,
    massViewWH,
    pointAndClickWH,
    dbIndex,
    viewportId,
    webSocket
  ) {
    newDLPreciseArgs = {
      element: element,
      screenPixelMode: screenPixelMode,
      massViewWH: massViewWH,
      pointAndClickWH: pointAndClickWH,
      dbIndex: dbIndex,
      viewportId: viewportId,
      webSocket: webSocket,
    };
    this.element = element;
    this.massViewWH = massViewWH;
    this.pointAndClickWH = pointAndClickWH;
    this.viewportId = viewportId;
    this.webSocket = webSocket;
    console.log(
      'TEsting separate instance of viewports exists',
      this.viewportId
    );

    this.dbNames = [
      defaultDB,
      mammo2D,
      mammo3D,
      breastUS,
      brainMRI,
      liverCT,
      liverMRI,
      lungCT,
      lungMRI,
      kidneyCT,
      kidneyMRI,
      ovaryCT,
      ovaryMRI,
      ovaryUS,
      thyroidCT,
      thyroidMRI,
      thyroidUS,
    ];

    this.currentDBIndex = dbIndex;
    this.activeSelect = null;
    this.activeBitmapWidthHeightTable = null;
    this.activeSelectUpMouseCount = 0;
    this.activeDownloadDLPreciseService = null;

    this.setShowOptions(
      this,
      this.dbNames[this.currentDBIndex],
      screenPixelMode
    );

    this.massViewWHOffset = massViewWH / 2;
    this.pointAndClickWHOffset = pointAndClickWH / 2;
    //this.lastImageDataUpperLeftXY = null;
    this.ctImage = cornerstone.getImage(element);
    this.ctViewPort = cornerstone.getViewport(element);
    this.dlCanvas = element.getElementsByTagName('canvas')[0];
    //this.dlCanvas.style.cursor= "url('cursor.cur'),default";
    this.dlCanvas.style.cursor = 'none';
    this.ctx = this.dlCanvas.getContext('2d');
    this.totalPixels = this.massViewWH * this.massViewWH;
    this.postProcess = false;

    this.showKeys = false;
    this.beforeCircleBackGroundPixels = null;
    this.theMag = { screen: 1.0, source: 1.0 };
    this.beforeScreenPixelModeArea = null;
    this.connectTimer = null;

    if (this.screenPixelMode == true) {
      this.greyScaleBitmap = null; //new Uint32Array(this.totalPixels);
    } else {
      this.greyScaleBitmap = this.ctImage.getPixelData();
    }
    this.processingRequest = true;
    this.element = element;
    cornerstone.dlPrecise = this;
    // this.openWebSocket(this, webSocket);
    this.serviceCallPixels = null;

    if (this.screenPixelMode == true) {
      this.drawCanvasMassView = new OffscreenCanvas(
        this.dlCanvas.width,
        this.dlCanvas.height
      );
      this.drawCanvasMassViewCtx = this.drawCanvasMassView.getContext('2d');
      let pixels = this.ctx.getImageData(
        0,
        0,
        this.dlCanvas.width,
        this.dlCanvas.height
      );
      this.drawCanvasMassViewCtx.putImageData(pixels, 0, 0);
    } else {
      this.drawCanvasMassView = new OffscreenCanvas(
        this.massViewWH,
        this.massViewWH
      );
      this.drawCanvasMassViewCtx = this.drawCanvasMassView.getContext('2d');
    }

    this.drawCanvasPointAndClick = new OffscreenCanvas(
      this.pointAndClickWH,
      this.pointAndClickWH
    );
    this.drawCanvasPointAndClickCtx = this.drawCanvasPointAndClick.getContext(
      '2d'
    );

    this.backBufferCanvasValid = true;

    this.socketLoadingMode = 0;
    this.marginIndex = 0;
    this.screenIconIndex = screenWHandMon;
    this.inMassViewMode = true;
    this.dlPointAndClickIcons = new Image();
    this.dlPointAndClickIcons.src = 'dlPointAndClickIconsTrans.png';

    this.mainIconClickArea = null;
    this.dropDownMenuClickArea = null;
    this.dropDownMenuShowing = noDropdownMenu;
    this.preDropDownPixels = null;
    this.inEditPointMode = false;
    this.lastMouseMoveEvent = null;
    this.rightMouseDown = false;
    this.lastSelectedMargin = null;
    this.matchLastSelectedMargin = null;
    this.sliceIndexArray = null;
    this.currentCSImageID = this.ctImage.imageId;
    this.searchResultsObject = null;
    this.marginCount = 0;
    this.marginArray = null;

    this.screenDropDown = [
      new Image(),
      new Image(),
      new Image(),
      new Image(),
      new Image(),
      new Image(),
      new Image(),
      new Image(),
    ];

    this.screenDropDown[screenAllOff].src = 'screenDropDownAllOffTrans.png';
    this.screenDropDown[screenAllOn].src = 'screenDropDownAllOnTrans.png';
    this.screenDropDown[screenWHon].src = 'screenDropDownWHonTrans.png';
    this.screenDropDown[screenMon].src = 'screenDropDownMonTrans.png';
    this.screenDropDown[screenOon].src = 'screenDropDownOvonTrans.png';
    this.screenDropDown[screenWHandMon].src = 'screenDropDownWHandMonTrans.png';
    this.screenDropDown[screenWHandOon].src =
      'screenDropDownWHandOvonTrans.png';
    this.screenDropDown[screenMandOon].src = 'screenDropDownMandOvonTrans.png';

    this.screenDropDownEditOff = [
      new Image(),
      new Image(),
      new Image(),
      new Image(),
      new Image(),
      new Image(),
      new Image(),
      new Image(),
    ];

    this.screenDropDownEditOff[screenAllOff].src =
      'screenDropDownAllOffEditOffTrans.png';
    this.screenDropDownEditOff[screenAllOn].src =
      'screenDropDownAllOnEditOffTrans.png';
    this.screenDropDownEditOff[screenWHon].src =
      'screenDropDownWHonEditOffTrans.png';
    this.screenDropDownEditOff[screenMon].src =
      'screenDropDownMonEditOffTrans.png';
    this.screenDropDownEditOff[screenOon].src =
      'screenDropDownOvonEditOffTrans.png';
    this.screenDropDownEditOff[screenWHandMon].src =
      'screenDropDownWHandMonEditOffTrans.png';
    this.screenDropDownEditOff[screenWHandOon].src =
      'screenDropDownWHandOvonEditOffTrans.png';
    this.screenDropDownEditOff[screenMandOon].src =
      'screenDropDownMandOvonEditOffTrans.png';

    this.setUpDropDown = [
      new Image(),
      new Image(),
      new Image(),
      new Image(),
      new Image(),
      new Image(),
      new Image(),
      new Image(),
    ];

    this.setUpDropDown[DBTrans].src = 'DBTrans.png';
    this.setUpDropDown[DSBTrans].src = 'DSBTrans.png';
    this.setUpDropDown[DSPBTrans].src = 'DSPBTrans.png';
    this.setUpDropDown[DSPBKTrans].src = 'DSPBKTrans.png';
    this.setUpDropDown[DPBTrans].src = 'DPBTrans.png';
    this.setUpDropDown[DPBKTrans].src = 'DPBKTrans.png';
    this.setUpDropDown[DBKTrans].src = 'DBKTrans.png';
    this.setUpDropDown[DSBKTrans].src = 'DSBKTrans.png';

    this.setSetupDropDownImage(this);

    this.dbDropDown = [new Image()];

    this.dbDropDown[dbButtons].src = 'dbButton01Trans.png';

    element.addEventListener('cornerstonenewimage', e =>
      this.handleEventCornerStoneNewImage(e, this)
    );
    element.addEventListener('cornerstoneimagerendered', e =>
      this.handleEventCornerstoneimagerendered(e, this)
    );
  }

  ////////////////////////////
  setShowOptions(object, dbSetting, screenPixelMode) {
    object.showAreaAndVolume = dbSetting.aAndV;
    object.showMargins = dbSetting.margin;
    object.showOverlay = dbSetting.overlay;
    object.showDiams = dbSetting.diams;
    if (screenPixelMode != null) {
      object.screenPixelMode = screenPixelMode;
    } else {
      object.screenPixelMode = dbSetting.sPixels;
    }

    object.postProcess = dbSetting.post;
    object.showKeys = dbSetting.keys;
  }
  /////////////////////////////////////
  handleEventCornerstoneimagerendered(event, thisObject) {
    if (thisObject == null) {
      return;
    }

    console.log('cornerstone rewrote screen image rendered');
    if (thisObject.processingRequest == true) {
      return;
    }

    if (thisObject.screenPixelMode == true) {
      thisObject.backBufferCanvasValid = false;
      thisObject.setCanvasValid();
      return;
    }

    if (event.buttons != 0) {
      if (thisObject.inMassViewMode == false) {
        thisObject.drawCurrentOverlayMouseMove();
      }
      return;
    }
    thisObject.drawCurrentOverlayMouseMove();
  }

  ///////////////////////////////////
  handleEventCornerStoneNewImage(event, thisObject) {
    console.log('cornerstone rewrote screen new I');
    if (thisObject == null) {
      return;
    }

    thisObject.currentCSImageID = event.detail.image.imageId;
  }

  //////////////////////////////////////////////
  socketOpenFailed(event, thisObject) {
    if (thisObject.connectTimer != null) {
      clearTimeout(thisObject.connectTimer);
      thisObject.connectTimer = null;
      console.log('timer killed');
    }
    console.log('thisObject Socket open failed');
    // dlPreciseRetry(thisObject);
  }

  ///////////////////////////////////////
  socketOpenSuccess(event) {
    console.log('dlPrecise Socket open Success');
    dlPreciseConnectTrys = 0;
  }

  ///////////////////////////////////////
  socketClose(event) {
    console.log('dlPrecise Socket Closed');
    //startingDLPreciseFromClick = false;
  }

  /////////////////////////////////////////////
  combineBitmapAreas(bitmapArea1, bitmapArea2) {
    let newBitmap = {
      x: bitmapArea1.x,
      y: bitmapArea1.y,
      endX: bitmapArea1.endX,
      endY: bitmapArea1.endY,
    };

    if (newBitmap.x > bitmapArea2.x) {
      newBitmap.x = bitmapArea2.x;
    }

    if (newBitmap.y > bitmapArea2.y) {
      newBitmap.y = bitmapArea2.y;
    }

    if (newBitmap.endX < bitmapArea2.endX) {
      newBitmap.endX = bitmapArea2.endX;
    }

    if (newBitmap.endY < bitmapArea2.endY) {
      newBitmap.endY = bitmapArea2.endY;
    }
    return newBitmap;
  }

  ///////////////////////////////////////////////
  putScreenPixelModePixelsOnScreen(overlayImageData, thisObject) {
    let drawCanvasMassViewCtx = thisObject.drawCanvasMassViewCtx;
    let overlayDimensions = thisObject.overlayDimensions;
    drawCanvasMassViewCtx.putImageData(
      overlayImageData,
      overlayDimensions.x,
      overlayDimensions.y
    );

    // if there is an ealier clean area that needs to be updated add it.
    thisObject.drawText(
      drawCanvasMassViewCtx,
      'S',
      overlayDimensions.x +
        ((overlayDimensions.xEnd - overlayDimensions.x) / 2 - 5),
      overlayDimensions.y + 15,
      massViewCircleFont,
      white
    );

    let currentBitmapArea = {
      x: overlayDimensions.x,
      y: overlayDimensions.y,
      endX: overlayDimensions.xEnd,
      endY: overlayDimensions.yEnd,
    };

    let combinedBitMapArea;
    if (thisObject.beforeScreenPixelModeArea != null) {
      combinedBitMapArea = thisObject.combineBitmapAreas(
        currentBitmapArea,
        thisObject.beforeScreenPixelModeArea
      );
    } else {
      combinedBitMapArea = currentBitmapArea;
    }

    thisObject.beforeScreenPixelModeArea = currentBitmapArea;

    let dirtyPixels = drawCanvasMassViewCtx.getImageData(
      combinedBitMapArea.x,
      combinedBitMapArea.y,
      combinedBitMapArea.endX - combinedBitMapArea.x + 1,
      combinedBitMapArea.endY - combinedBitMapArea.y + 1
    );

    thisObject.ctx.putImageData(
      dirtyPixels,
      combinedBitMapArea.x,
      combinedBitMapArea.y
    );

    if (thisObject.serviceCallPixels != null) {
      drawCanvasMassViewCtx.putImageData(
        thisObject.serviceCallPixels.pixels,
        overlayDimensions.x,
        overlayDimensions.y
      );
      thisObject.serviceCallPixels = null;
    }
  }
  ///////////////////////////////////////
  socketMessage(event, thisObject) {
    startingDLPreciseFromClick = false;

    console.log('Socket loading mode::: ', thisObject);

    thisObject.getMagnification(thisObject.theMag, thisObject);
    switch (thisObject.socketLoadingMode) {
      case 0: {
        let returnData = new Int8Array(event.data);
        switch (returnData[0]) {
          case 0: {
            // error message.
            let message = new Int8Array(
              event.data.slice(4, event.data.byteLength)
            );
            let enc = new TextDecoder('utf-8');
            thisObject.processingRequest = false;
            break;
          }
          case 1: {
            // image loaded success
            thisObject.processingRequest = false;

            break;
          }
          case 2: {
            if (
              thisObject.backBufferCanvasValid == false ||
              latestActiveViewport !== thisObject.viewportId
            ) {
              thisObject.processingRequest = false;
              return;
            }
            let clampedArray = new Uint8ClampedArray(
              event.data.slice(4, event.data.byteLength)
            );
            let overlayImageData = new ImageData(
              clampedArray,
              thisObject.massViewWH
            );
            if (thisObject.screenPixelMode == true) {
              thisObject.putScreenPixelModePixelsOnScreen(
                overlayImageData,
                thisObject
              );
            } else {
              thisObject.drawCanvasMassViewCtx.putImageData(
                overlayImageData,
                0,
                0
              );
              // if there is an ealier clean area that needs to be updated add it.
              thisObject.drawText(
                thisObject.drawCanvasMassViewCtx,
                'D',
                thisObject.massViewWHOffset - 5,
                15,
                massViewCircleFont,
                white
              );

              thisObject.drawCurrentOverlayMouseMove(thisObject);
            }

            thisObject.processingRequest = false;
            break;
          }
          case 3: {
            returnData = new Int32Array(event.data);
            thisObject.headerInts = returnData;
            thisObject.selectedMarginIndex = returnData[1];
            thisObject.marginCount = returnData[2];
            thisObject.overlayWidthAndHeight = returnData[3];
            thisObject.overlyByteCount =
              thisObject.overlayWidthAndHeight *
              thisObject.overlayWidthAndHeight *
              4;
            thisObject.marginArray = [];

            // load Margins
            thisObject.socketLoadingMode = 1;
            thisObject.marginIndex = 0;
            break;
          }
          case 4: {
            returnData = new Int32Array(event.data);
            if (returnData[0] == 0) {
              console.log('nothing found create message\n');
              break;
            }

            thisObject.searchResultsObject = thisObject.createSearchResultsObject();
            thisObject.searchResultsObject.matchCount = returnData[1];
            thisObject.socketLoadingMode = 2;
            break;
          }
        }
        break;
      }
      case 1: {
        let marginEntry = { defs: null, overlay: null, xyPoints: null };
        let startInt =
          marginIntHeader + marginDefIntCount * thisObject.marginIndex;
        marginEntry.defs = thisObject.headerInts.slice(
          startInt,
          startInt + marginDefIntCount
        );

        // load the overlay.
        let clampedArray = new Uint8ClampedArray(
          event.data.slice(0, thisObject.overlyByteCount)
        );
        marginEntry.overlayImageData = new ImageData(
          clampedArray,
          thisObject.pointAndClickWH
        );

        // load the XYPoints
        marginEntry.xyPoints = new Uint16Array(
          event.data.slice(thisObject.overlyByteCount, event.data.byteLength)
        );
        thisObject.marginArray.push(marginEntry);
        thisObject.marginIndex++;

        if (thisObject.marginIndex >= thisObject.marginCount) {
          thisObject.socketLoadingMode = 0;
          thisObject.inMassViewMode = false;
          thisObject.rightMouseDown = true;
          if (thisObject.screenPixelMode == true) {
            thisObject.showMassScreenPixelMode(thisObject);
          } else {
            thisObject.showMass(thisObject);
          }

          if (thisObject.inEditPointMode == false) {
            thisObject.processingRequest = false;
            thisObject.dlCanvas.style.cursor = 'default';
          }
        }
        break;
      }
      case 2: {
        let lesionMatch = new Object();

        let lesionMatchXML = new TextDecoder().decode(event.data);

        lesionMatch.lesionID = thisObject.getXML('lesionid', lesionMatchXML);
        lesionMatch.lesionBaseURL = thisObject.getXML(
          'lesioniddirectory',
          lesionMatchXML
        );
        lesionMatch.percentMatch = thisObject.getXML(
          'percentmatch',
          lesionMatchXML
        );
        lesionMatch.segmentationPercent = thisObject.getXML(
          'segmentationpercent',
          lesionMatchXML
        );
        lesionMatch.densityPercent = thisObject.getXML(
          'densitypercent',
          lesionMatchXML
        );
        lesionMatch.diagnosis = thisObject.getXML('diagnosis', lesionMatchXML);
        lesionMatch.type = thisObject.getXML('type', lesionMatchXML);
        lesionMatch.trueImageWidth = 0;

        lesionMatch.greyScaleURL = thisObject.createLesionIDURL(
          'greyscaleBitmap.bmp',
          lesionMatch.lesionBaseURL
        );
        lesionMatch.greyScaleMarginURL = thisObject.createLesionIDURL(
          'greyscaleMarginBitmap.bmp',
          lesionMatch.lesionBaseURL
        );
        lesionMatch.greyScaleOverlayURL = thisObject.createLesionIDURL(
          'greyscaleOverlayBitmap.bmp',
          lesionMatch.lesionBaseURL
        );
        lesionMatch.marginBitmapURL = thisObject.createLesionIDURL(
          'marginBitmap.bmp',
          lesionMatch.lesionBaseURL
        );
        lesionMatch.overlayBitmapURL = thisObject.createLesionIDURL(
          'marginBitmap.bmp',
          lesionMatch.lesionBaseURL
        );

        thisObject.searchResultsObject.matchObjects.push(lesionMatch);

        if (
          thisObject.searchResultsObject.matchObjects.length >=
          thisObject.searchResultsObject.matchCount
        ) {
          // remove the search object from dlprecise so can float on its own
          let searchResultsObject = thisObject.searchResultsObject;
          thisObject.searchResultsObject = null;
          thisObject.displaySearchResults(searchResultsObject);
          thisObject.socketLoadingMode = 0;
          thisObject.processingRequest = false;
        }
        thisObject.processingRequest = false;
        break;
      }
    }
  }

  //////////////////////////////////////
  destroy(thisDlPrecise) {
    thisDlPrecise.ctImage = null;
    thisDlPrecise.greyScaleBitmap = null;
    thisDlPrecise.dlCanvas.style.cursor = 'none';
    thisDlPrecise.drawCanvasMassView = null;
    thisDlPrecise.drawCanvasPointAndClick = null;
    thisDlPrecise.dlPointAndClickIcons = null;
    thisDlPrecise.screenDropDown = null;
    thisDlPrecise.screenDropDownEditOff = null;
    thisDlPrecise.setUpDropDown = null;
    thisDlPrecise.dbDropDown = null;

    if (thisDlPrecise.webSocket != null) {
      thisDlPrecise.webSocket.removeEventListener('error', e =>
        thisDlPrecise.socketOpenFailed(e, thisDlPrecise)
      );
      thisDlPrecise.webSocket.removeEventListener(
        'open',
        thisDlPrecise.socketOpenSuccess
      );
      thisDlPrecise.webSocket.removeEventListener(
        'close',
        thisDlPrecise.socketClose
      );
      thisDlPrecise.webSocket.removeEventListener(
        'message',
        thisDlPrecise.socketMessage
      );
      thisDlPrecise.webSocket.close();
      thisDlPrecise.webSocket = null;
    }

    thisDlPrecise.dlCanvas.removeEventListener(
      'mousedown',
      thisDlPrecise.processMouseDown
    );
    thisDlPrecise.dlCanvas.removeEventListener(
      'mouseup',
      thisDlPrecise.processMouseup
    );
    thisDlPrecise.dlCanvas.removeEventListener(
      'mousemove',
      thisDlPrecise.processMouseMoved
    );
    thisDlPrecise.dlCanvas.removeEventListener(
      'wheel',
      thisDlPrecise.processMouseWheel
    );

    thisDlPrecise.element.removeEventListener(
      'cornerstonenewimage',
      thisDlPrecise.handleEventCornerStoneNewImage
    );
    thisDlPrecise.element.removeEventListener(
      'cornerstoneimagerendered',
      thisDlPrecise.handleEventCornerstoneimagerendered
    );
    thisDlPrecise.dlCanvas.style.cursor = "url('cursor.cur')";
  }

  //////////////////////////////////////////////////////
  getDisplayImageURL(lesionMatch, displayImageIndex) {
    switch (displayImageIndex) {
      case 0: {
        return lesionMatch.greyScaleOverlayURL;
      }
      case 1: {
        return lesionMatch.greyScaleMarginURL;
      }
      case 2: {
        return lesionMatch.greyScaleURL;
      }
      case 3: {
        return lesionMatch.overlayBitmapURL;
      }
      case 4: {
        return lesionMatch.marginBitmapURL;
      }
    }
  }

  /////////////////////////////////////
  createSearchResultsObject() {
    let searchResultsObject = new Object();
    searchResultsObject.matchCount = 0;
    searchResultsObject.matchObjects = new Array();
    searchResultsObject.selectedMatchIndex = 0;
    searchResultsObject.displayImageIndex = 0;
    searchResultsObject.table = null;
    searchResultsObject.displayImage = new Image();
    searchResultsObject.minTableWidth = minLDB3TableWidth;
    searchResultsObject.setMouseEvents = new Array();
    searchResultsObject.tableLDB3Id = ldb3TableDisplayCounter;
    ldb3TableDisplayCounter++;
    return searchResultsObject;
  }

  ///////////////////////////////////////////////
  lesionURLFailed(event, thisObject) {
    let lesionMatch = event.target;

    let displayIndex = displayImage.searchResultsObject.displayImageIndex;

    console.log(
      'URL ' +
        dlPrecise.getDisplayImageURL(lesionMatch, displayIndex) +
        ' failed to load'
    );
  }

  //////////////////////////////////////////////
  tableMouseMove(event) {
    let table = event.target.searchResultsObject.table;
    table.style.left =
      (parseInt(table.style.left) + event.movementX).toString() + 'px';
    table.style.top =
      (parseInt(table.style.top) + event.movementhttpY).toString() + 'px';
  }

  ////////////////////
  tableMouseDown(event) {
    event.target.addEventListener('mousemove', dlPrecise.tableMouseMove);
    event.target.addEventListener(
      'mouseleave',
      dlPrecise.removeMouseMoveEvents
    );
    event.target.addEventListener('mouseup', dlPrecise.removeMouseMoveEvents);
  }

  ////////////////////////////////////////
  removeMouseMoveEvents(event) {
    event.target.removeEventListener('mousemove', dlPrecise.tableMouseMove);
    event.target.removeEventListener(
      'mouseleave',
      dlPrecise.removeMouseMoveEvents
    );
    event.target.removeEventListener(
      'mouseup',
      dlPrecise.removeMouseMoveEvents
    );
  }

  ///////////////////////////////////////////////
  addDecimalPoint(percent) {
    let percentPos = percent.length - 1;
    return percent.substring(0, percentPos) + '.' + percent.charAt(percentPos);
  }

  ///////////////////////////////////
  loadNewImageDisplayFormat(searchResultsObject) {
    searchResultsObject.displayImage.src = dlPrecise.getDisplayImageURL(
      searchResultsObject.matchObjects[searchResultsObject.selectedMatchIndex],
      searchResultsObject.displayImageIndex
    );
  }
  /////////////////////////////////////////
  displayOverlay(event) {
    let searchResultsObject = event.currentTarget.searchResultsObject;
    searchResultsObject.displayImageIndex = 0;
    dlPrecise.loadNewImageDisplayFormat(searchResultsObject);
  }

  ///////////////////////////////////////////
  displayMargin(event) {
    let searchResultsObject = event.currentTarget.searchResultsObject;
    searchResultsObject.displayImageIndex = 1;
    dlPrecise.loadNewImageDisplayFormat(searchResultsObject);
  }

  //////////////////////////////////
  displayGreyScale(event) {
    let searchResultsObject = event.currentTarget.searchResultsObject;
    searchResultsObject.displayImageIndex = 2;
    dlPrecise.loadNewImageDisplayFormat(searchResultsObject);
  }
  ////////////////////////////////////
  displayImageDec(event) {
    dlPrecise.displayImageDecInc(1.0 - incDecConstant);
  }
  ////////////////////////////////////
  displayImageInc(event) {
    dlPrecise.displayImageDecInc(1.0 + incDecConstant);
  }

  /////////////////////////////////
  displayImageDecInc(incDecValue) {
    let searchResultsObject = event.currentTarget.searchResultsObject;

    let displayImage = searchResultsObject.displayImage;

    let lesionMatch =
      searchResultsObject.matchObjects[searchResultsObject.selectedMatchIndex];

    let holdWidth = parseInt(displayImage.width * incDecValue);
    let holdHeight = 0;

    if (
      holdWidth >
        lesionMatch.trueImageWidth -
          lesionMatch.trueImageWidth * incDecConstant &&
      holdWidth < lesionMatch.trueImageWidth
    ) {
      holdWidth = lesionMatch.trueImageWidth;
      holdHeight = lesionMatch.trueImageHeight;
    } else {
      holdHeight = parseInt(displayImage.height * incDecValue);
    }

    let maxWidth = document.body.clientWidth * 0.8;
    let minWidth = 100;

    if (holdWidth >= maxWidth) {
      holdHeight *= maxWidth / holdWidth;
      holdWidth = maxWidth;
    } else {
      if (holdWidth < minWidth) {
        holdHeight = minWidth / holdWidth;
        holWidth = minWidth;
      }
    }

    // make new image can't enlarge old image to larger size.

    // remove old event listners.
    displayImage.removeEventListener(
      'load',
      dlPrecise.displaySearchResultsTable
    );
    displayImage.removeEventListener('error', dlPrecise.lesionURLFailed);

    let newImage = new Image();
    newImage.width = holdWidth;
    newImage.height = holdHeight;

    newImage.searchResultsObject = searchResultsObject;
    newImage.addEventListener('load', dlPrecise.displaySearchResultsTable);
    newImage.addEventListener('error', dlPrecise.lesionURLFailed);

    let newWidth = newImage.width.toString() + 'px';
    let newHeight = newImage.height.toString() + 'px';
    let cell = document.getElementById(
      'displayImageCell' + searchResultsObject.tableLDB3Id
    );
    let row = document.getElementById(
      'displayImageRow' + searchResultsObject.tableLDB3Id
    );

    cell.style.height = newHeight;
    row.style.height = newHeight;

    cell.removeChild(displayImage);

    if (minLDB3TableWidth <= holdWidth) {
      cell.style.width = newWidth;
      row.style.width = newWidth;
      searchResultsObject.table.style.width = newWidth;

      let resultNavTable = document.getElementById(
        'resultNavTable' + searchResultsObject.tableLDB3Id
      );
      resultNavTable.style.width = newWidth;

      row = document.getElementById(
        'resultRow1' + searchResultsObject.tableLDB3Id
      );
      row.style.width = newWidth;
      row = document.getElementById(
        'resultRow2' + searchResultsObject.tableLDB3Id
      );
      row.style.width = newWidth;
    }

    newImage.src = displayImage.src;
    cell.appendChild(newImage);
    searchResultsObject.displayImage = newImage;
  }

  ////////////////////////////////////
  dbSelected(event) {
    dlPrecise.activeSelectUpMouseCount++;

    if (dlPrecise.activeSelectUpMouseCount <= 1) {
      return;
    }
    dlPrecise.currentDBIndex = event.currentTarget.selectedIndex;
    dlPrecise.activeSelectUpMouseCount = 0;
    dlPrecise.removeActiveSelectTable();

    dlPrecise.setShowOptions(
      dlPrecise,
      dlPrecise.dbNames[dlPrecise.currentDBIndex]
    );

    if (dlPrecise.screenPixelMode == true) {
      dlPrecise.setScreenDropDownImage();
      dlPrecise.showMassScreenPixelMode();
    } else {
      dlPrecise.showMass();
    }
    dlPrecise.processingRequest = false;
  }

  ///////////////////////////////
  removeActiveSelectTable() {
    if (dlPrecise.activeSelect != null) {
      dlPrecise.activeSelect.removeEventListener(
        'mouseup',
        dlPrecise.dbSelected
      );
      document.body.removeChild(dlPrecise.activeSelect);
      dlPrecise.activeSelect = null;
    }
  }

  /////////////////////////////////
  downLoadDLPreciseService() {
    dlPrecise.removeActiveDownloadDLPreciseService();
    // document.location.href = 'dlPreciseServiceLoader.exe';
    document.location.href =
      'http://viewer.deeplookmedical.net/images/dlPreciseServiceLoader.exe';
  }
  //////////////////////////////////////////////////////////////
  removeActiveDownloadDLPreciseService() {
    if (dlPrecise.activeDownloadDLPreciseService != null) {
      dlPrecise.removeObjectEvents(dlPrecise.activeDownloadDLPreciseService);
      document.body.removeChild(dlPrecise.activeDownloadDLPreciseService);
      dlPrecise.activeDownloadDLPreciseService = null;
    }
  }
  /////////////////////////////////////////////
  removeActiveBitmapWidthHeight(thisObject) {
    if (thisObject.activeBitmapWidthHeightTable != null) {
      thisObject.removeObjectEvents(thisObject.activeBitmapWidthHeightTable);
      document.body.removeChild(thisObject.activeBitmapWidthHeightTable);
      thisObject.activeBitmapWidthHeightTable = null;
    }
  }

  //////////////////////////////////
  removeObjectEvents(object) {
    if (object.setMouseEvents != null) {
      for (const event of object.setMouseEvents) {
        event.own.removeEventListener(event.ename, event.func);
      }
    }
  }

  //////////////////////////////////////////////
  switchWHView(event, thisObject) {
    let viewCell = event.currentTarget;
    let segmentCell = document.getElementById('segmentSetHW');

    viewCell.style.backgroundColor = '#0944b3';
    viewCell.style.color = '#48cce6';

    segmentCell.style.backgroundColor = '#797979';
    segmentCell.style.color = '#e1e1e1';
    thisObject.activeBitmapWidthHeightTable.lastCanvasXYRad.massViewSelected = true;
  }

  /////////////////////////////////////////////
  switchWHSegment(event, thisObject) {
    let segmentCell = event.currentTarget;
    let viewCell = document.getElementById('viewSetHW');

    segmentCell.style.backgroundColor = '#0944b3';
    segmentCell.style.color = '#48cce6';

    viewCell.style.backgroundColor = '#797979';
    viewCell.style.color = '#e1e1e1';
    thisObject.activeBitmapWidthHeightTable.lastCanvasXYRad.massViewSelected = false;

    thisObject.drawLastPreCirclePixels(thisObject);

    let widthHightPixels =
      thisObject.theMag.screen * thisObject.pointAndClickWH;
    let lastCanvasXYRad =
      thisObject.activeBitmapWidthHeightTable.lastCanvasXYRad;

    let radius = (widthHightPixels + 1) / 2;

    lastCanvasXYRad.massViewSelected = false;
    //lastCanvasXYRad.rad = radius;
    lastCanvasXYRad.startDragX = -1;
    lastCanvasXYRad.startDragY = -1;
    lastCanvasXYRad.rad = thisObject.drawWHCircle(
      lastCanvasXYRad.x,
      lastCanvasXYRad.y,
      radius,
      thisObject
    );
  }

  /////////////////////////////////////////
  buildAndDisplayTextField(parentTable, thisObject) {
    let setMouseEvents = parentTable.setMouseEvents;
    let table = document.createElement('table');

    table.style.textAlign = 'center';
    table.style.backgroundColor = '#041c4a';
    table.style.color = '#2ccdf4';
    table.style.border = '1px solid #3a3f99';

    let row = document.createElement('tr');
    let cell = document.createElement('td');
    cell.innerHTML = '&nbsp;&nbsp;diameter&nbsp;&nbsp;';
    row.appendChild(cell);
    table.appendChild(row);

    let buttonTable = document.createElement('table');
    row = document.createElement('tr');
    cell = document.createElement('td');
    cell.style.backgroundColor = '#0944b3';
    cell.style.color = '#48cce6';
    cell.style.width = '100px';
    cell.style.border = '1px solid #000000';

    setMouseEvents.push({
      own: cell,
      ename: 'mouseup',
      func: e => thisObject.switchWHView(e, thisObject),
    });
    cell.addEventListener('mouseup', e =>
      thisObject.switchWHView(e, thisObject)
    );
    cell.innerHTML = 'view';
    cell.id = 'viewSetHW';

    row.appendChild(cell);
    cell = document.createElement('td');
    cell.style.backgroundColor = '#797979';
    cell.style.color = '#e1e1e1';
    cell.style.width = '100px';
    cell.innerHTML = 'segment';
    cell.style.border = '1px solid #202020';

    setMouseEvents.push({
      own: cell,
      ename: 'mouseup',
      func: e => thisObject.switchWHSegment(e, thisObject),
    });
    cell.addEventListener('mouseup', e =>
      thisObject.switchWHSegment(e, thisObject)
    );
    cell.id = 'segmentSetHW';

    row.appendChild(cell);
    buttonTable.appendChild(row);

    row = document.createElement('tr');
    cell = document.createElement('td');
    cell.style.backgroundColor = '#ffffff';
    cell.style.color = '#000000';
    cell.style.width = '100px';
    cell.style.border = '1px solid #000000';
    cell.innerHTML = '' + thisObject.massViewWH + 'px';
    parentTable.massViewWHCell = cell;
    row.appendChild(cell);
    cell = document.createElement('td');
    cell.style.backgroundColor = '#ffffff';
    cell.style.color = '#000000';
    cell.style.border = '1px solid #000000';
    cell.style.width = '100px';
    cell.innerHTML = '' + thisObject.pointAndClickWH + 'px';
    parentTable.pointAndClickWHCell = cell;
    row.appendChild(cell);

    buttonTable.appendChild(row);

    let tableRow = document.createElement('tr');
    let tableCell = document.createElement('td');

    tableCell.appendChild(buttonTable);
    tableRow.appendChild(tableCell);

    table.appendChild(tableRow);

    return table;
  }

  ///////////////////////////////////////////
  drawLastPreCirclePixels(thisObject) {
    if (thisObject.beforeCircleBackGroundPixels == null) {
      return;
    }
    thisObject.ctx.putImageData(
      thisObject.beforeCircleBackGroundPixels.pixels,
      thisObject.beforeCircleBackGroundPixels.x,
      thisObject.beforeCircleBackGroundPixels.y
    );

    thisObject.beforeCircleBackGroundPixels = null;
  }
  ///////////////////////////////////////////////////
  saveWHSize(e, thisObject) {
    let table = thisObject.activeBitmapWidthHeightTable;

    let lastCanvasXYRad = table.lastCanvasXYRad;

    let screenPixelMode = thisObject.screenPixelMode;
    let element = thisObject.element;

    let massViewWH = thisObject.massViewWH;
    let pointAndClickWH = thisObject.pointAndClickWH;

    if (lastCanvasXYRad.massViewSelected == true) {
      massViewWH = parseInt(table.massViewWHCell.innerHTML);
    } else {
      pointAndClickWH = parseInt(table.pointAndClickWHCell.innerHTML);
    }

    thisObject.removeActiveBitmapWidthHeight(thisObject);
    thisObject.drawLastPreCirclePixels(thisObject);

    let dbIndex = thisObject.currentDBIndex;

    if (clearDLPrecise(thisObject) == false) {
      return;
    }
    debugger;
    dlPreciseConnectTrys = 0;
    // thisObject = new DLPrecise();
    // element,
    // screenPixelMode,
    // massViewWH,
    // pointAndClickWH,
    // dbIndex,
    // thisObject.viewportId,
    // dlSocket

    console.log(newDLPreciseArgs);
    thisObject.destroy(thisObject);
    newDLPreciseArgs = {
      ...newDLPreciseArgs,
      element,
      screenPixelMode,
      massViewWH,
      pointAndClickWH,
      dbIndex,
    };
    dlPreciseWrapper.destroy();
    dlPreciseWrapper = new DLPreciseWrapper();
  }

  ///////////////////////////////////////////////////
  cancelWHSize(thisObject) {
    thisObject.removeActiveBitmapWidthHeight(thisObject);
    thisObject.drawLastPreCirclePixels(thisObject);

    if (thisObject.screenPixelMode == true) {
      thisObject.showMassScreenPixelMode(thisObject);
    } else {
      thisObject.showMass(thisObject);
    }

    thisObject.inMassViewMode = false;
    thisObject.processingRequest = false;
    thisObject.dlCanvas.style.cursor = 'default';
  }

  ////////////////////////////////////////////////
  downloadDLPreciseService() {
    if (dlPrecise.activeDownloadDLPreciseService != null) {
      return;
    }

    let table = document.createElement('table');

    dlPrecise.activeDownloadDLPreciseService = table;
    table.setMouseEvents = new Array();
    let width = 300;
    let height = 200;

    let bRad = '10px';

    let centerX = window.innerWidth / 2;
    table.style.cellPadding = '10px';
    table.style.color = '#000000';
    table.style.backgroundColor = '#5acce6';

    table.style.borderRadius = bRad;
    //table.style.borderWidth = "2px";
    // table.style.borderColor = "#3e8d9f";
    table.style.borderCollapse = 'none';
    table.style.width = width.toString() + 'px';
    table.style.height = height.toString() + 'px';

    table.style.position = 'absolute';
    table.style.zIndex = '4000';
    table.style.left = (centerX - width / 2).toString() + 'px';
    table.style.top = (height * 0.66).toString() + 'px';

    let row = document.createElement('tr');
    row.style.borderRadius = bRad;
    row.style.backgroundColor = '#5acce6';

    let cell = document.createElement('td');
    cell.style.borderRadius = bRad;

    // inner table used to get the border.
    let iTable = document.createElement('table');
    cell.append(iTable);

    row.appendChild(cell);
    table.appendChild(row);

    width = 296;
    height = 196;

    iTable.style.color = '#000000';
    iTable.style.backgroundColor = '#090c29';

    iTable.style.borderRadius = bRad;
    iTable.style.marginLeft = 'auto';
    iTable.style.marginRight = 'auto';
    iTable.style.marginTop = 'auto';
    iTable.style.marginBottom = 'auto';

    iTable.style.borderCollapse = 'none';
    iTable.style.width = width.toString() + 'px';
    iTable.style.height = height.toString() + 'px';

    row = document.createElement('tr');
    row.style.borderRadius = bRad;
    row.style.backgroundColor = '#3e8d9f';

    cell = document.createElement('td');
    cell.style.borderRadius = bRad;
    cell.style.backgroundColor = '#090c29';
    cell.innerHTML =
      'Activate(load) DLPrecise Tools:<br><br><b>Mass View<BR>One Click Segementation<BR>Phenotype Database</b>';
    cell.style.textAlign = 'center';
    cell.style.color = '#ffffff';

    row.append(cell);
    iTable.append(row);

    row = document.createElement('tr');
    row.style.borderRadius = bRad;
    row.style.backgroundColor = '#3e8d9f';

    cell = document.createElement('td');
    cell.style.borderRadius = bRad;
    cell.style.backgroundColor = '#090c29';
    cell.style.textAlign = 'center';
    cell.style.color = '#ffffff';
    cell.style.height = '50px';

    row.append(cell);
    iTable.append(row);

    let bTable = document.createElement('table');
    cell.append(bTable);

    width = 230;
    height = 40;

    bTable.style.backgroundColor = '#090c29';
    //bTable.style.borderRadius = bRad;
    bTable.style.marginLeft = 'auto';
    bTable.style.marginRight = 'auto';
    bTable.style.marginTop = 'auto';
    bTable.style.marginBottom = 'auto';

    bTable.style.borderCollapse = 'none';
    bTable.style.width = width.toString() + 'px';
    bTable.style.height = height.toString() + 'px';

    row = document.createElement('tr');
    // row.style.borderRadius = bRad;
    row.style.backgroundColor = '#090c29';
    bTable.append(row);

    cell = document.createElement('td');
    //cell.style.borderRadius = bRad;
    cell.style.backgroundColor = '#00b000';
    cell.style.width = '100px';
    cell.style.border = '1px solid #3a3f99';
    cell.style.textAlign = 'center';
    cell.style.color = '#ffffff';
    cell.style.height = '40px';
    cell.innerHTML = 'Activate';
    table.setMouseEvents.push({
      own: cell,
      ename: 'mouseup',
      func: dlPrecise.removeActiveDownloadDLPreciseService,
    });
    cell.addEventListener('mouseup', dlPrecise.downLoadDLPreciseService);
    row.append(cell);

    cell = document.createElement('td');
    //cell.style.borderRadius = bRad;
    cell.style.backgroundColor = '#090c29';
    cell.style.width = '30px';
    cell.style.textAlign = 'center';
    cell.style.color = '#ffffff';
    cell.style.height = '40px';

    row.append(cell);

    cell = document.createElement('td');
    //cell.style.borderRadius = bRad;
    cell.style.backgroundColor = '#b00000';
    cell.style.width = '100px';
    cell.style.border = '1px solid #3a3f99';
    cell.style.textAlign = 'center';
    cell.style.color = '#ffffff';
    cell.style.height = '40px';
    cell.innerHTML = 'cancel';
    table.setMouseEvents.push({
      own: cell,
      ename: 'mouseup',
      func: dlPrecise.removeActiveDownloadDLPreciseService,
    });
    cell.addEventListener(
      'mouseup',
      dlPrecise.removeActiveDownloadDLPreciseService
    );
    row.append(cell);

    document.body.appendChild(table);

    return table;
  }

  ////////////////////////////////////////////////
  buildAndDisplayBitmapWidthHeight(xPos, yPos, thisObject) {
    thisObject.removeActiveBitmapWidthHeight(thisObject);
    let table = document.createElement('table');

    table.setMouseEvents = new Array();

    table.style.position = 'absolute';
    table.style.zIndex = '3000';
    table.style.left = '' + xPos + 'px';
    table.style.top = '' + yPos + 'px';

    table.style.textAlign = 'center';
    table.style.backgroundColor = '#041c4a';
    table.style.color = '#2ccdf4';
    table.style.border = '4px solid #041c4a';

    let row = document.createElement('tr');
    let cell = document.createElement('td');
    cell.style.height = '30px';
    cell.innerHTML = '&nbsp;&nbsp;drag circle edge&nbsp;&nbsp;';
    row.appendChild(cell);
    table.appendChild(row);

    row = document.createElement('tr');
    cell = document.createElement('td');
    cell.appendChild(thisObject.buildAndDisplayTextField(table, thisObject));
    row.appendChild(cell);
    table.appendChild(row);

    row = document.createElement('tr');
    cell = document.createElement('td');
    cell.style.height = '10px';
    row.appendChild(cell);
    table.appendChild(row);

    /// save and cancel button
    let saveCancelTable = document.createElement('table');

    saveCancelTable.style.marginLeft = 'auto';
    saveCancelTable.style.marginRight = 'auto';

    row = document.createElement('tr');
    cell = document.createElement('td');

    table.setMouseEvents.push({
      own: cell,
      ename: 'mouseup',
      func: e => thisObject.saveWHSize(e, thisObject),
    });
    cell.addEventListener('mouseup', e => thisObject.saveWHSize(e, thisObject));

    cell.innerHTML = 'save';
    cell.style.color = '#000000';
    cell.style.backgroundColor = '#00b000';
    cell.style.width = '100px';
    cell.style.border = '1px solid #3a3f99';
    row.appendChild(cell);

    cell = document.createElement('td');
    table.setMouseEvents.push({
      own: cell,
      ename: 'mouseup',
      func: dlPrecise.cancelWHSize,
    });
    cell.addEventListener('mouseup', dlPrecise.cancelWHSize);
    cell.innerHTML = 'cancel';
    cell.style.color = '#000000';
    cell.style.backgroundColor = '#b00000';
    cell.style.width = '100px';
    cell.style.border = '1px solid #3a3f99';
    row.appendChild(cell);
    saveCancelTable.appendChild(row);

    row = document.createElement('tr');
    cell = document.createElement('td');

    cell.appendChild(saveCancelTable);
    row.appendChild(cell);

    table.appendChild(row);

    dlPrecise.processingRequest = true;
    document.body.appendChild(table);

    return table;
  }
  /////////////////////////////////////////////////
  buildAndDisplayLesionDBSelect(selectChoices, xPos, yPos) {
    dlPrecise.removeActiveSelectTable();
    dlPrecise.activeSelect = document.createElement('select');

    let activeSelect = dlPrecise.activeSelect;

    let index = 0;

    for (const val of selectChoices) {
      let option = document.createElement('option');
      option.value = val.name;
      option.text = val.name;

      if (index == dlPrecise.currentDBIndex) {
        option.selected = true;
      }
      index++;
      activeSelect.appendChild(option);
    }

    activeSelect.style.position = 'absolute';
    activeSelect.style.zIndex = '2000';
    activeSelect.style.left = '' + xPos + 'px';
    activeSelect.style.top = '' + yPos + 'px';
    activeSelect.addEventListener('mouseup', dlPrecise.dbSelected);
    dlPrecise.activeSelectUpMouseCount = 0;

    dlPrecise.processingRequest = true;
    document.body.appendChild(activeSelect);
  }

  /////////////////////////////////////////////
  buildImageButtonsDisplay(buttonWHInt, buttonWHpx, searchResultsObject) {
    let barTable = document.createElement('table');

    barTable.style.height = buttonWHpx;
    barTable.style.marginLeft = '100px';
    barTable.style.marginRight = 'auto';

    let buttonBetweenSpace = '2px';
    let row = document.createElement('tr');
    row.style.height = buttonWHpx;

    let cell = document.createElement('td');
    cell.style.height = buttonWHpx;
    let button = new Image();
    button.src = 'overlayButton.bmp';
    button.style.width = buttonWHpx;
    button.style.height = buttonWHpx;
    cell.searchResultsObject = searchResultsObject;
    cell.append(button);
    searchResultsObject.setMouseEvents.push({
      own: cell,
      ename: 'mouseup',
      func: dlPrecise.displayOverlay,
    });

    cell.addEventListener('mouseup', dlPrecise.displayOverlay);

    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.height = buttonWHpx;
    cell.style.width = buttonBetweenSpace;
    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.height = buttonWHpx;
    button = new Image();
    button.src = 'marginButton.bmp';
    button.style.width = buttonWHpx;
    button.style.height = buttonWHpx;
    cell.append(button);
    cell.searchResultsObject = searchResultsObject;
    searchResultsObject.setMouseEvents.push({
      own: cell,
      ename: 'mouseup',
      func: dlPrecise.displayMargin,
    });

    cell.addEventListener('mouseup', dlPrecise.displayMargin);

    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.height = buttonWHpx;
    cell.style.width = buttonBetweenSpace;
    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.height = buttonWHpx;
    button = new Image();
    button.src = 'greyscaleButton.bmp';
    button.style.width = buttonWHpx;
    button.style.height = buttonWHpx;
    cell.append(button);
    cell.searchResultsObject = searchResultsObject;
    searchResultsObject.setMouseEvents.push({
      own: cell,
      ename: 'mouseup',
      func: dlPrecise.displayGreyScale,
    });

    cell.addEventListener('mouseup', dlPrecise.displayGreyScale);

    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.height = buttonWHpx;
    cell.style.width = '5px';
    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.height = buttonWHpx;
    cell.style.background = '#97e0f0';
    cell.style.width = '50px';
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.style.textAlign = 'center';
    cell.id = 'displayMagnification' + searchResultsObject.tableLDB3Id;
    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.height = buttonWHpx;
    cell.style.width = buttonBetweenSpace;
    cell.style.backGround = '#5acce6';
    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.height = buttonWHpx;
    button = new Image();
    button.src = 'magNeg.png';
    button.style.width = buttonWHpx;
    button.style.height = buttonWHpx;
    cell.append(button);
    cell.searchResultsObject = searchResultsObject;
    searchResultsObject.setMouseEvents.push({
      own: cell,
      ename: 'mouseup',
      func: dlPrecise.displayImageDec,
    });

    cell.addEventListener('mouseup', dlPrecise.displayImageDec);

    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.height = buttonWHpx;
    cell.style.width = buttonBetweenSpace;
    cell.style.backGround = '#5acce6';
    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.height = buttonWHpx;
    button = new Image();
    button.src = 'magPos.png';
    button.style.width = buttonWHpx;
    button.style.height = buttonWHpx;
    cell.append(button);
    cell.searchResultsObject = searchResultsObject;
    searchResultsObject.setMouseEvents.push({
      own: cell,
      ename: 'mouseup',
      func: dlPrecise.displayImageInc,
    });
    cell.addEventListener('mouseup', dlPrecise.displayImageInc);
    row.appendChild(cell);

    barTable.appendChild(row);
    return barTable;
  }
  ///////////////////////////////////////////
  buildAttributeDisplay(lesionMatch, tableWidth, tableLDB3Id) {
    let attributeTable = document.createElement('table');
    attributeTable.style.width = tableWidth;

    // row 1
    let row = document.createElement('tr');
    row.style.width = tableWidth;

    let colOneLength = '85px';
    let colTwoLength = 'auto';
    let colThreeLength = '90px';
    let colFourLength = '55px';

    let cell = document.createElement('td');
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.style.width = colOneLength;
    cell.innerHTML = '&nbsp;&nbsp;Lesion ID:';
    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.style.width = colTwoLength;
    cell.innerHTML = lesionMatch.lesionID;
    cell.id = 'lesionID' + tableLDB3Id;
    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.style.width = colThreeLength;
    cell.innerHTML = '&nbsp;&nbsp;Match %:';
    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.style.width = colFourLength;
    cell.style.textAlign = 'center';
    cell.style.color = '#333ebf';
    cell.id = 'matchPercent' + tableLDB3Id;
    cell.innerHTML = dlPrecise.addDecimalPoint(lesionMatch.percentMatch);
    row.appendChild(cell);

    attributeTable.appendChild(row);

    // row 2
    row = document.createElement('tr');
    row.style.width = tableWidth;

    cell = document.createElement('td');
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.style.width = colOneLength;
    cell.innerHTML = '&nbsp;&nbsp;Diagnosis:';
    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.style.width = colTwoLength;

    if (lesionMatch.diagnosis.charAt(0) == 'b') {
      cell.style.color = '#333ebf';
    } else {
      cell.style.color = '#b00000';
    }

    cell.id = 'diagnosis' + tableLDB3Id;
    cell.innerHTML = lesionMatch.diagnosis;
    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.style.width = colThreeLength;
    cell.innerHTML = '&nbsp;&nbsp;Segment %:';
    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.style.width = colFourLength;
    cell.style.textAlign = 'center';
    cell.style.color = '#333ebf';
    cell.id = 'segmentPercent' + tableLDB3Id;
    cell.innerHTML = dlPrecise.addDecimalPoint(lesionMatch.segmentationPercent);
    row.appendChild(cell);
    attributeTable.appendChild(row);

    // row 3
    row = document.createElement('tr');
    row.style.width = tableWidth;

    cell = document.createElement('td');
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.style.width = colOneLength;
    cell.innerHTML = '&nbsp;&nbsp;Type:';
    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.style.width = colTwoLength;
    cell.style.color = '#333ebf';

    cell.innerHTML = lesionMatch.type;
    cell.id = 'lesionType' + tableLDB3Id;
    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.style.width = colThreeLength;
    cell.innerHTML = '&nbsp;&nbsp;Density %:';
    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.style.width = colFourLength;
    cell.style.textAlign = 'center';
    cell.style.color = '#333ebf';
    cell.id = 'densityPercent' + tableLDB3Id;
    cell.innerHTML = dlPrecise.addDecimalPoint(lesionMatch.densityPercent);
    row.appendChild(cell);
    attributeTable.appendChild(row);

    return attributeTable;
  }

  ///////////////////////////////////
  setNewTableImage(displayImage) {
    // remove event listeners so don't create leak

    displayImage.removeEventListener(
      'load',
      dlPrecise.displaySearchResultsTable
    );
    displayImage.removeEventListener('error', dlPrecise.lesionURLFailed);

    let newDisplayImage = new Image();

    let searchResultsObject = displayImage.searchResultsObject;

    newDisplayImage.searchResultsObject = searchResultsObject;
    newDisplayImage.addEventListener(
      'load',
      dlPrecise.displaySearchResultsTable
    );
    newDisplayImage.addEventListener('error', dlPrecise.lesionURLFailed);

    newDisplayImage.src = dlPrecise.getDisplayImageURL(
      searchResultsObject.matchObjects[searchResultsObject.selectedMatchIndex],
      searchResultsObject.displayImageIndex
    );
  }
  ////////////////////////////
  setTableElements(searchResultsObject) {
    let element = document.getElementById(
      'NofN' + searchResultsObject.tableLDB3Id
    );
    element.innerHTML =
      '' +
      (searchResultsObject.selectedMatchIndex + 1) +
      ' of ' +
      searchResultsObject.matchCount;

    let lesionMatch =
      searchResultsObject.matchObjects[searchResultsObject.selectedMatchIndex];

    element = document.getElementById(
      'lesionID' + searchResultsObject.tableLDB3Id
    );
    element.innerHTML = lesionMatch.lesionID;

    element = document.getElementById(
      'matchPercent' + searchResultsObject.tableLDB3Id
    );
    element.innerHTML = dlPrecise.addDecimalPoint(lesionMatch.percentMatch);

    element = document.getElementById(
      'diagnosis' + searchResultsObject.tableLDB3Id
    );

    if (lesionMatch.diagnosis.charAt(0) == 'b') {
      element.style.color = '#333ebf';
    } else {
      element.style.color = '#b00000';
    }
    element.innerHTML = lesionMatch.diagnosis;

    element = document.getElementById(
      'segmentPercent' + searchResultsObject.tableLDB3Id
    );
    element.innerHTML = dlPrecise.addDecimalPoint(
      lesionMatch.segmentationPercent
    );

    element = document.getElementById(
      'lesionType' + searchResultsObject.tableLDB3Id
    );
    element.innerHTML = lesionMatch.type;

    element = document.getElementById(
      'densityPercent' + searchResultsObject.tableLDB3Id
    );
    element.innerHTML = dlPrecise.addDecimalPoint(lesionMatch.densityPercent);
    dlPrecise.setNewTableImage(searchResultsObject.displayImage);
  }

  /////////////////
  closeTable(event) {
    let searchResultsObject = event.currentTarget.searchResultsObject;

    // remove all button events. Stop memory leaking.
    let setMouseEvents = searchResultsObject.setMouseEvents;

    while (setMouseEvents.length > 0) {
      let setEvent = setMouseEvents.pop();
      setEvent.own.removeEventListener(setEvent.ename, setEvent.func);
    }

    document.body.removeChild(searchResultsObject.table);
    searchResultsObject.table = null;
  }

  //////////////////
  leftArrowEvent(event) {
    let searchResultsObject = event.currentTarget.searchResultsObject;

    searchResultsObject.selectedMatchIndex--;
    if (searchResultsObject.selectedMatchIndex < 0) {
      searchResultsObject.selectedMatchIndex = 0;
      return;
    }
    dlPrecise.setTableElements(searchResultsObject);
  }

  ////////////////////////////////////////////
  hideResults(event) {
    let tableLDB3Id = event.currentTarget.searchResultsObject.tableLDB3Id;
    let row = document.getElementById('displayImageRow' + tableLDB3Id);
    row.style.display = 'none';

    row = document.getElementById('resultRow2' + tableLDB3Id);
    row.style.display = 'none';

    row = document.getElementById('resultRow1' + tableLDB3Id);
    row.style.display = 'none';
  }

  ////////////////////////////////////////////
  showResults(event) {
    let tableLDB3Id = event.currentTarget.searchResultsObject.tableLDB3Id;
    let row = document.getElementById('displayImageRow' + tableLDB3Id);
    row.style.display = '';

    row = document.getElementById('resultRow2' + tableLDB3Id);
    row.style.display = '';

    row = document.getElementById('resultRow1' + tableLDB3Id);
    row.style.display = '';
  }

  //////////////////
  rightArrowEvent(event) {
    let searchResultsObject = event.currentTarget.searchResultsObject;
    searchResultsObject.selectedMatchIndex++;

    if (
      searchResultsObject.selectedMatchIndex >= searchResultsObject.matchCount
    ) {
      searchResultsObject.selectedMatchIndex =
        searchResultsObject.matchCount - 1;
      return;
    }

    dlPrecise.setTableElements(searchResultsObject);
  }
  /////////////////////////////////////////////
  buildNavigationTopBar(searchResultsObject, barWidth, barHeight) {
    // create navagation bar table.
    let navigationTable = document.createElement('table');
    navigationTable.id = 'resultNavTable' + searchResultsObject.tableLDB3Id;
    let row = document.createElement('tr');

    row.style.width = barWidth;
    row.style.height = barHeight;

    let cell = document.createElement('td');

    let lesionIDTitle =
      '&nbsp;Top ' + searchResultsObject.matchCount + ' Matches';

    cell.style.background = '#5acce6';
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.style.height = barHeight;
    cell.searchResultsObject = searchResultsObject;

    searchResultsObject.setMouseEvents.push({
      own: cell,
      ename: 'mousedown',
      func: dlPrecise.tableMouseDown,
    });
    cell.addEventListener('mousedown', dlPrecise.tableMouseDown);
    cell.style.textAlign = 'center';
    cell.innerHTML = lesionIDTitle;
    row.appendChild(cell);

    cell = document.createElement('td');
    cell.style.background = '#97e0f0';
    cell.style.width = '70px';
    cell.style.height = barHeight;
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.style.textAlign = 'center';
    cell.id = 'NofN' + searchResultsObject.tableLDB3Id;

    let oneOf =
      '' +
      (searchResultsObject.selectedMatchIndex + 1) +
      ' of ' +
      searchResultsObject.matchCount;

    cell.innerHTML = oneOf;
    row.appendChild(cell);

    // space
    cell = document.createElement('td');
    cell.style.background = '#5acce6';
    cell.style.width = '3px';
    cell.style.height = barHeight;
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    row.appendChild(cell);

    // left arrow
    cell = document.createElement('td');
    cell.style.backGround = '#5acce6';
    cell.style.width = barHeight;
    cell.style.height = barHeight;
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.innerHTML = '<img src="leftArrowResultBox.png">';
    cell.searchResultsObject = searchResultsObject;

    searchResultsObject.setMouseEvents.push({
      own: cell,
      ename: 'mouseup',
      func: dlPrecise.leftArrowEvent,
    });

    cell.addEventListener('mouseup', dlPrecise.leftArrowEvent);

    row.appendChild(cell);

    // right arrow
    cell = document.createElement('td');
    cell.style.backGround = '#5acce6';
    cell.style.width = barHeight;
    cell.style.height = barHeight;
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.innerHTML = '<img src="rightArrowResultBox.png">';
    cell.searchResultsObject = searchResultsObject;

    searchResultsObject.setMouseEvents.push({
      own: cell,
      ename: 'mouseup',
      func: dlPrecise.rightArrowEvent,
    });
    cell.addEventListener('mouseup', dlPrecise.rightArrowEvent);

    row.appendChild(cell);

    // 5 pix space
    cell = document.createElement('td');
    cell.style.backGround = '#5acce6';
    cell.style.width = '5px';
    cell.style.height = barHeight;
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    row.appendChild(cell);

    // hide box
    cell = document.createElement('td');
    cell.style.backGround = '#5acce6';
    cell.style.width = barHeight;
    cell.style.height = barHeight;
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.searchResultsObject = searchResultsObject;

    searchResultsObject.setMouseEvents.push({
      own: cell,
      ename: 'mouseup',
      func: dlPrecise.hideResults,
    });
    cell.addEventListener('mouseup', dlPrecise.hideResults);

    cell.innerHTML = '<img src="hideResultBox.png">';
    row.appendChild(cell);

    // show box
    cell = document.createElement('td');
    cell.style.backGround = '#5acce6';
    cell.style.width = barHeight;
    cell.style.height = barHeight;
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.searchResultsObject = searchResultsObject;

    searchResultsObject.setMouseEvents.push({
      own: cell,
      ename: 'mouseup',
      func: dlPrecise.showResults,
    });
    cell.addEventListener('mouseup', dlPrecise.showResults);

    cell.innerHTML = '<img src="showResultBox.png">';
    row.appendChild(cell);

    // 5 pix space
    cell = document.createElement('td');
    cell.style.backGround = '#5acce6';
    cell.style.width = '5px';
    cell.style.height = barHeight;
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    row.appendChild(cell);

    // close
    cell = document.createElement('td');
    cell.style.backGround = '#5acce6';
    cell.style.width = barHeight;
    cell.style.height = barHeight;
    cell.style.padding = '0px';
    cell.style.margin = '0px';
    cell.innerHTML = '<img src="closeResultBox.png">';
    cell.searchResultsObject = searchResultsObject;
    searchResultsObject.setMouseEvents.push({
      own: cell,
      ename: 'mouseup',
      func: dlPrecise.closeTable,
    });
    cell.addEventListener('mouseup', dlPrecise.closeTable);
    row.appendChild(cell);

    navigationTable.style.border = 'none';
    navigationTable.style.borderSpacing = '0px';
    navigationTable.style.borderCollapse = 'collapse';
    navigationTable.style.width = barWidth;
    navigationTable.style.height = barHeight;
    navigationTable.style.margin = '0px';
    navigationTable.style.padding = '0px';
    navigationTable.appendChild(row);

    return navigationTable;
  }

  /////////////////////////////////////////
  setDisplayMagnification(displayImage, lesionMatch) {
    let displayMagnificationCell = document.getElementById(
      'displayMagnification' + displayImage.searchResultsObject.tableLDB3Id
    );

    displayMagnificationCell.innerHTML =
      parseInt(
        (displayImage.width / lesionMatch.trueImageWidth) * 100
      ).toString() + '%';
  }

  ////////////////////////////////////////////////////////
  displaySearchResultsTable(event) {
    // always a new image here, when
    if (event.target == null) {
      return;
    }

    if (event.target.hasOwnProperty('searchResultsObject') == false) {
      return;
    }

    let searchResultsObject = event.target.searchResultsObject;
    let displayImage = event.target;

    let lesionMatch =
      searchResultsObject.matchObjects[searchResultsObject.selectedMatchIndex];
    if (lesionMatch.trueImageWidth == 0) {
      lesionMatch.trueImageWidth = displayImage.width;
      lesionMatch.trueImageHeight = displayImage.height;
    }

    if (searchResultsObject.table == null) {
      let initialMagnification =
        searchResultsObject.minTableWidth / lesionMatch.trueImageWidth;

      let tableWidth = parseInt(
        displayImage.width * initialMagnification + 0.5
      );

      // set display Image width, should auto set height.
      displayImage.width = tableWidth;

      if (tableWidth < searchResultsObject.minTableWidth) {
        tableWidth = searchResultsObject.minTableWidth.toString() + 'px';
      } else {
        tableWidth = parseInt(tableWidth + 0.5).toString() + 'px';
      }

      // set image display width and height

      let navigationTableHeight = '30px';
      let navigationTableHeightInt = 30;
      searchResultsObject.table = document.createElement('table');
      let table = searchResultsObject.table;

      // top row
      let cell = document.createElement('td');
      cell.style.width = tableWidth;
      cell.style.background = '#5acce6';
      cell.style.padding = '0px';
      cell.style.margin = '0px';
      cell.appendChild(
        dlPrecise.buildNavigationTopBar(
          searchResultsObject,
          tableWidth,
          navigationTableHeight
        )
      );

      let row = document.createElement('tr');
      row.style.height = navigationTableHeight;
      row.appendChild(cell);

      table.appendChild(row);

      // middle - support text
      cell = document.createElement('td');
      cell.style.width = tableWidth;

      cell.style.background = '#ffffff';
      cell.style.padding = '0px';
      cell.style.margin = '0px';
      cell.appendChild(
        dlPrecise.buildAttributeDisplay(
          lesionMatch,
          tableWidth,
          searchResultsObject.tableLDB3Id
        )
      );

      row = document.createElement('tr');
      row.id = 'resultRow1' + searchResultsObject.tableLDB3Id;
      row.appendChild(cell);

      table.appendChild(row);

      // image button - support text
      cell = document.createElement('td');
      cell.style.width = tableWidth;
      cell.style.height = navigationTableHeight;

      cell.style.background = '#ffffff';
      cell.style.padding = '0px';
      cell.style.margin = '0px';
      cell.appendChild(
        dlPrecise.buildImageButtonsDisplay(
          navigationTableHeightInt,
          navigationTableHeight,
          searchResultsObject
        )
      );

      row = document.createElement('tr');
      row.id = 'resultRow2' + searchResultsObject.tableLDB3Id;
      row.appendChild(cell);

      table.appendChild(row);

      // bottom - image display
      cell = document.createElement('td');
      cell.style.width = tableWidth;
      cell.style.background = '#000000';
      cell.style.padding = '0px';
      cell.style.margin = '0px';
      cell.style.textAlign = 'center';
      cell.id = 'displayImageCell' + searchResultsObject.tableLDB3Id;
      cell.appendChild(displayImage);

      row = document.createElement('tr');
      row.id = 'displayImageRow' + searchResultsObject.tableLDB3Id;
      row.style.height = displayImage.height + 'px';
      row.appendChild(cell);

      table.appendChild(row);

      table.style.width = tableWidth;
      table.style.border = '1px solid #5acce6';
      table.style.position = 'absolute';

      let bodyRect = document.body.getBoundingClientRect();
      let viewPRect = dlPrecise.dlCanvas.getBoundingClientRect();

      let leftOffset = viewPRect.left - bodyRect.left;
      let topOffset = viewPRect.top - bodyRect.top;

      if (dlPrecise.screenPixelMode == true) {
        table.style.left =
          (dlPrecise.dirtyArea.x + dlPrecise.dirtyArea.width).toString() + 'px';
        table.style.top = dlPrecise.dirtyArea.y.toString() + 'px';
      } else {
        table.style.left =
          (leftOffset + dlPrecise.holdLastImageDataLowerRightXY.x).toString() +
          'px';
        table.style.top =
          (
            topOffset +
            dlPrecise.holdLastImageDataUpperLeftXY.y -
            displayImage.height / 2
          ).toString() + 'px';
      }
      table.style.zIndex = '1000';
      table.style.borderSpacing = '0px';
      table.style.borderCollapse = 'collapse';
      table.style.padding = '0px';
      table.style.margin = '0px';
      document.body.appendChild(table);
    } else {
      let imageCell = document.getElementById(
        'displayImageCell' + searchResultsObject.tableLDB3Id
      );
      displayImage.width = searchResultsObject.displayImage.width;
      imageCell.removeChild(searchResultsObject.displayImage);

      // replace old image with new imaget that caused the event.
      searchResultsObject.displayImage = displayImage;
      let imageRow = document.getElementById(
        'displayImageRow' + searchResultsObject.tableLDB3Id
      );
      imageRow.style.height = displayImage.height + 'px';
      imageCell.appendChild(displayImage);
    }

    dlPrecise.setDisplayMagnification(displayImage, lesionMatch);
  }

  ////////////////////////////////////////////////////
  displaySearchResults(searchResultsObject) {
    if (searchResultsObject.matchCount <= 0) {
      return;
    }
    // does it exist yet (on screen etc..)
    //   if(searchResultsObject.table == null)
    // {
    // need to create it.
    // load image to get width
    searchResultsObject.displayImage.searchResultsObject = searchResultsObject;

    searchResultsObject.displayImage.addEventListener(
      'load',
      dlPrecise.displaySearchResultsTable
    );
    searchResultsObject.displayImage.addEventListener(
      'error',
      dlPrecise.lesionURLFailed
    );

    searchResultsObject.displayImage.src = dlPrecise.getDisplayImageURL(
      searchResultsObject.matchObjects[searchResultsObject.selectedMatchIndex],
      searchResultsObject.displayImageIndex
    );

    return;
    // }
  }
  ///////////////////////////////////////////////////////////
  /*

      this.screenDropDown[screenAllOff].src = 'screenDropDownAllOffTrans.png';
   var resultFrame = document.createElement("div");

   resultFrame.style = "position: absolute; left: 0; top: 0; width: 290px; height: 100px;z-index: 1000;background-color: #0000ff";

   resultFrame.innerHTML =  '<div style="border: 4px solid purple;"><div style= "padding: 12px;">myfirst results frame absolute </div></div>';

   document.body.appendChild(resultFrame);
   */

  ////////////////////////////////////////////////
  drawText(ctx, textString, xPos, yPos, fontSizeAndStyle, color) {
    ctx.font = fontSizeAndStyle;
    ctx.fillStyle = color;
    ctx.fillText(textString, xPos, yPos);
  }

  /////////////////////////////////////////////////
  drawLine(ctx, xPosStart, yPosStart, xPosEnd, yPosEnd, lineWidth, lDiamColor) {
    ctx.beginPath();
    ctx.moveTo(xPosStart, yPosStart);
    ctx.lineTo(xPosEnd, yPosEnd);
    ctx.strokeStyle = lDiamColor;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  //////////////////////////////////////////////////
  setSetupDropDownImage(thisObject) {
    if (thisObject.postProcess == false) {
      if (thisObject.screenPixelMode == false) {
        if (thisObject.showKeys == false) {
          thisObject.setUpIconIndex = DBTrans;
        } else {
          thisObject.setUpIconIndex = DBKTrans;
        }
      } else {
        if (thisObject.showKeys == false) {
          thisObject.setUpIconIndex = DSBTrans;
        } else {
          thisObject.setUpIconIndex = DSBKTrans;
        }
      }
    } else {
      if (thisObject.screenPixelMode == false) {
        if (thisObject.showKeys == false) {
          thisObject.setUpIconIndex = DPBTrans;
        } else {
          thisObject.setUpIconIndex = DPBKTrans;
        }
      } else {
        if (thisObject.showKeys == false) {
          thisObject.setUpIconIndex = DSPBTrans;
        } else {
          thisObject.setUpIconIndex = DSPBKTrans;
        }
      }
    }
  }

  //////////////////////////////////////////////////
  setScreenDropDownImage(thisObject) {
    if (thisObject.showMargins == true) {
      if (thisObject.showOverlay == true) {
        if (thisObject.showDiams == true) {
          thisObject.screenIconIndex = screenAllOn;
        } else {
          thisObject.screenIconIndex = screenMandOon;
        }
      } else {
        // overlays off
        if (thisObject.showDiams == true) {
          thisObject.screenIconIndex = screenWHandMon;
        } else {
          thisObject.screenIconIndex = screenMon;
        }
      }
    } else {
      // margins off
      if (thisObject.showOverlay == true) {
        if (thisObject.showDiams == true) {
          thisObject.screenIconIndex = screenWHandOon;
        } else {
          thisObject.screenIconIndex = screenOon;
        }
      } else {
        // margin and overlay off.
        if (thisObject.showDiams == true) {
          thisObject.screenIconIndex = screenWHon;
        } else {
          thisObject.screenIconIndex = screenAllOff;
        }
      }
    }
  }

  ///////////////////////////////////////
  copyPreWriteMassArea(moveYPosUp, thisObject) {
    let rightBot = moveYPosUp * 2;
    let upperLeftXY;
    let lowerRightXY;
    console.log('Viewport:::', thisObject.viewportId);
    console.log('overlaydimension:::', thisObject.overlayDimensions);
    if (thisObject.viewportId !== latestActiveViewport) return;
    if (thisObject.screenPixelMode == true) {
      // load the screen area to overwrite do can put back.
      upperLeftXY = {
        x: thisObject.overlayDimensions.x,
        y: thisObject.overlayDimensions.y - moveYPosUp,
      };
      lowerRightXY = {
        x: thisObject.overlayDimensions.xEnd + rightBot,
        y: thisObject.overlayDimensions.yEnd + rightBot,
      };
    } else {
      // load the screen area to overwrite do can put back.
      upperLeftXY = cornerstone.pixelToCanvas(thisObject.element, {
        x: thisObject.overlayDimensions.x,
        y: thisObject.overlayDimensions.y - moveYPosUp,
      });
      lowerRightXY = cornerstone.pixelToCanvas(thisObject.element, {
        x: thisObject.overlayDimensions.xEnd + rightBot,
        y: thisObject.overlayDimensions.yEnd + rightBot,
      });
    }

    upperLeftXY.x = parseInt(upperLeftXY.x);
    upperLeftXY.y = parseInt(upperLeftXY.y);

    lowerRightXY.x = parseInt(lowerRightXY.x);
    lowerRightXY.y = parseInt(lowerRightXY.y);

    if (upperLeftXY.x < 0) {
      upperLeftXY.x = 0;
    }
    if (upperLeftXY.y < 0) {
      upperLeftXY.y = 0;
    }

    lowerRightXY.x += 5; // cover round off.
    lowerRightXY.y += 5; // cover round off.

    if (lowerRightXY.x >= thisObject.dlCanvas.width) {
      lowerRightXY.x = thisObject.dlCanvas.width - 1;
    }

    if (lowerRightXY.y >= thisObject.dlCanvas.height) {
      lowerRightXY.y = thisObject.dlCanvas.height - 1;
    }

    let pixelWidth = lowerRightXY.x - upperLeftXY.x;
    let pixelHeight = lowerRightXY.y - upperLeftXY.y;

    if (thisObject.screenPixelMode == false) {
      thisObject.preWriteImagePixels = thisObject.ctx.getImageData(
        upperLeftXY.x,
        upperLeftXY.y,
        pixelWidth,
        pixelHeight
      );
    }

    thisObject.holdLastImageDataUpperLeftXY = upperLeftXY;
    thisObject.holdLastImageDataLowerRightXY = lowerRightXY;
  }

  ////////////////////////////////
  clearLastDrawnArea(thisObject) {
    if (
      thisObject.holdLastImageDataUpperLeftXY != null &&
      thisObject.preWriteImagePixels != null &&
      thisObject.viewportId === latestActiveViewport
    ) {
      thisObject.ctx.putImageData(
        thisObject.preWriteImagePixels,
        thisObject.holdLastImageDataUpperLeftXY.x,
        thisObject.holdLastImageDataUpperLeftXY.y
      );
      thisObject.holdLastImageDataUpperLeftXY = null;
      thisObject.preWriteImagePixels = null;
    }
  }

  /////////////////////////////////////////////////////////////
  showMass(thisObject) {
    thisObject.clearLastDrawnArea(thisObject);

    thisObject.copyPreWriteMassArea(
      iconsYPosOffset + profileNameHeightOffset,
      thisObject
    );
    if (
      thisObject.marginCount == 0 ||
      thisObject.marginArray == null ||
      latestActiveViewport !== thisObject.viewportId
    ) {
      return;
    }

    let margin = thisObject.marginArray[thisObject.selectedMarginIndex];
    let ctx = thisObject.ctx;

    if (thisObject.showOverlay == true) {
      thisObject.drawCanvasPointAndClickCtx.putImageData(
        margin.overlayImageData,
        0,
        0
      );
      ctx.drawImage(
        thisObject.drawCanvasPointAndClick,
        thisObject.overlayDimensions.x,
        thisObject.overlayDimensions.y,
        thisObject.pointAndClickWH,
        thisObject.pointAndClickWH
      );
    }

    let xOffset = margin.defs[marginXOffset] + thisObject.overlayDimensions.x;
    let yOffset = margin.defs[marginYOffset] + thisObject.overlayDimensions.y;
    let iconsXOffset =
      xOffset + margin.defs[marginBoundWidth] / 2 - iconsXPosOffset;
    let iconsYOffset = yOffset - iconsYPosOffset;

    console.log({ iconsXOffset, iconsYOffset });

    ctx.drawImage(
      thisObject.dlPointAndClickIcons,

      iconsXOffset,
      iconsYOffset
    );

    thisObject.mainIconClickArea = {
      left: iconsXOffset,
      top: iconsYOffset,
      right: iconsXOffset + mainIconsWidth,
      bottom: iconsYOffset + mainIconsHeight,
    };

    thisObject.drawText(
      ctx,
      thisObject.dbNames[thisObject.currentDBIndex].name + '  D',
      thisObject.mainIconClickArea.left,
      thisObject.mainIconClickArea.top - profileDrawSpace,
      profileNameFont,
      iconLightBlue
    );

    if (thisObject.showMargins == true) {
      let xyPoints = margin.xyPoints;
      ctx.beginPath();
      //ctx.strokeStyle = '#fefe05';

      if (thisObject.dlCanvas.baseURI.indexOf('238245') >= 0) {
        ctx.strokeStyle = '#0000D2'; //'#fefe05';
      } else {
        ctx.strokeStyle = '#0000D2';
      }

      ctx.moveTo(xyPoints[0] + xOffset, xyPoints[1] + yOffset);

      let pointCount = margin.defs[marginXYPointCount] * 2;
      let inc;
      for (inc = 2; inc < pointCount; inc += 2) {
        ctx.lineTo(xyPoints[inc] + xOffset, xyPoints[inc + 1] + yOffset);
      }

      ctx.strokeStyle = '#0000D2';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    if (thisObject.showDiams == true) {
      thisObject.drawLine(
        ctx,
        margin.defs[marginLDXStart] + thisObject.overlayDimensions.x,
        margin.defs[marginLDYStart] + thisObject.overlayDimensions.y,
        margin.defs[marginLDXEnd] + thisObject.overlayDimensions.x,
        margin.defs[marginLDYEnd] + thisObject.overlayDimensions.y,
        diamLineWidth,
        lDiamColor
      );

      thisObject.drawLine(
        ctx,
        margin.defs[marginSDXStart] + thisObject.overlayDimensions.x,
        margin.defs[marginSDYStart] + thisObject.overlayDimensions.y,
        margin.defs[marginSDXEnd] + thisObject.overlayDimensions.x,
        margin.defs[marginSDYEnd] + thisObject.overlayDimensions.y,
        diamLineWidth,
        SDiamColor
      );

      thisObject.drawText(
        ctx,
        'LD: ' + margin.defs[marginLLengthPixel] + 'px',
        xOffset + margin.defs[marginBoundWidth] + 2,
        yOffset + 22,
        hwFont,
        lDiamColor
      );

      thisObject.drawText(
        ctx,
        'SD: ' + margin.defs[marginSLengthPixel] + 'px',
        xOffset + margin.defs[marginBoundWidth] + 2,
        yOffset + 22 * 2,
        hwFont,
        SDiamColor
      );
    }

    if (thisObject.showKeys == true) {
      let xPos = margin.defs[marginXOffset] + thisObject.overlayDimensions.x;
      let yPos =
        margin.defs[marginYOffset] +
        thisObject.overlayDimensions.y +
        margin.defs[marginBoundHeight] +
        25;

      const dColor = '#0000D2';
      const hwFont = '20px Arial';

      let keys =
        'ra ' +
        margin.defs[marginRatio] +
        ' up ' +
        margin.defs[marginUsedPercent] +
        ' ng ' +
        margin.defs[marginNormalizedGreyscale] +
        ' sp ' +
        margin.defs[marginSpiculation] +
        ' cd ' +
        margin.defs[marginCentralizedDensity] +
        ' ba ' +
        margin.defs[marginBalance] +
        ' de ' +
        margin.defs[marginDensity] +
        ' pl ' +
        margin.defs[marginPleomorphis];
      thisObject.drawText(ctx, keys, xPos, yPos, hwFont, dColor);
    }
  }

  //////////////////////////////////////////////
  getDirtyAreaSegment(thisObject) {
    if (thisObject.matchLastSelectedMargin != null) {
      let holdSelectedMarginIndex = thisObject.getClosestMatch(
        thisObject.matchLastSelectedMargin,
        thisObject.marginArray,
        thisObject.marginCount
      );
      if (holdSelectedMarginIndex <= -1) {
        return;
      }
      thisObject.selectedMarginIndex = holdSelectedMarginIndex;
    }

    let margin = thisObject.marginArray[thisObject.selectedMarginIndex];

    let xOffset = margin.defs[marginXOffset] + thisObject.overlayDimensions.x;
    let yOffset = margin.defs[marginYOffset] + thisObject.overlayDimensions.y;

    let iconsXOffset =
      xOffset + margin.defs[marginBoundWidth] / 2 - iconsXPosOffset;
    let iconsYOffset = yOffset - iconsYPosOffset;
    thisObject.mainIconClickArea = {
      left: iconsXOffset,
      top: iconsYOffset,
      right: iconsXOffset + mainIconsWidth,
      bottom: iconsYOffset + mainIconsHeight,
    };

    let dirtyArea = {
      x: thisObject.overlayDimensions.x,
      y: thisObject.overlayDimensions.y,
      width:
        thisObject.overlayDimensions.xEnd - thisObject.overlayDimensions.x + 1,
      height:
        thisObject.overlayDimensions.yEnd - thisObject.overlayDimensions.y + 1,
    };

    let mainIconClickArea = thisObject.mainIconClickArea;

    if (mainIconClickArea.left < dirtyArea.x) {
      dirtyArea.width += dirtyArea.x - mainIconClickArea.left;
      dirtyArea.x = mainIconClickArea.left;
    }

    if (mainIconClickArea.right > dirtyArea.x + dirtyArea.width) {
      dirtyArea.width +=
        mainIconClickArea.right - (dirtyArea.x + dirtyArea.width);
    }

    if (mainIconClickArea.top - profileNameHeightOffset < dirtyArea.y) {
      dirtyArea.height +=
        dirtyArea.y - (mainIconClickArea.top - profileNameHeightOffset);
      dirtyArea.y = mainIconClickArea.top - profileNameHeightOffset;
    }

    if (mainIconClickArea.bottom > dirtyArea.y + dirtyArea.height) {
      dirtyArea.height +=
        mainIconClickArea.bottom - (dirtyArea.y + dirtyArea.height);
    }

    // check SD and HD Text
    if (thisObject.showDiams == true) {
      let textOuterLeft = xOffset + margin.defs[marginBoundWidth] + 2 + 100;
      let xPos = dirtyArea.x + dirtyArea.width;

      if (textOuterLeft > xPos) {
        dirtyArea.width += textOuterLeft - xPos;
      }
    }

    const keyWidth = 450;
    const keyHeight = 25;

    if (thisObject.showKeys == true) {
      let xPos = mainIconClickArea.left + 2 + keyWidth;
      let yPos =
        margin.defs[marginYOffset] +
        thisObject.overlayDimensions.y +
        margin.defs[marginBoundHeight] +
        25 +
        keyHeight;

      if (xPos > dirtyArea.x + dirtyArea.width) {
        dirtyArea.width += xPos - (dirtyArea.x + dirtyArea.width);
      }

      if (yPos > dirtyArea.y + dirtyArea.height) {
        dirtyArea.height += yPos - (dirtyArea.y + dirtyArea.height);
      }
    }

    if (dirtyArea.x > 1) {
      dirtyArea.x -= 2;
      dirtyArea.width += 2;
    } else {
      if (dirtyArea.x > 0) {
        dirtyArea.x -= 1;
        dirtyArea.width += 1;
      }
    }

    if (dirtyArea.x + dirtyArea.width > thisObject.drawCanvasMassView.width) {
      dirtyArea.width -=
        dirtyArea.x + dirtyArea.width - thisObject.drawCanvasMassView.width;
    }
    return dirtyArea;
  }

  //////////////////////////////////////////////
  getDirtyAreaMassView() {
    let dirtyArea = {
      x: dlPrecise.overlayDimensions.x,
      y: dlPrecise.overlayDimensions.y,
      width:
        dlPrecise.overlayDimensions.xEnd - dlPrecise.overlayDimensions.x + 1,
      height:
        dlPrecise.overlayDimensions.yEnd - dlPrecise.overlayDimensions.y + 1,
    };

    return dirtyArea;
  }
  ////////////////////////////////////////////////
  setSliceSelectedIndex(selectedSlice) {
    if (
      dlPrecise.currentCSImageID == null ||
      dlPrecise.sliceIndexArray == null
    ) {
      return 0;
    }

    let inc;
    for (inc = 0; inc < dlPrecise.sliceIndexArray.length; inc++) {
      if (
        dlPrecise.currentCSImageID.localeCompare(
          dlPrecise.sliceIndexArray[inc].sliceID
        ) == 0
      ) {
        dlPrecise.sliceIndexArray[inc].marginIndex = selectedSlice;
        return;
      }
    }
  }

  //////////////////////////////////////
  getClosestMatch(matchMargin, marginArray, marginCount) {
    let inc;

    if (dlPrecise.currentCSImageID == null) {
      return 0;
    }

    for (inc = 0; inc < dlPrecise.sliceIndexArray.length; inc++) {
      if (
        dlPrecise.currentCSImageID.localeCompare(
          dlPrecise.sliceIndexArray[inc].sliceID
        ) == 0
      ) {
        return dlPrecise.sliceIndexArray[inc].marginIndex;
      }
    }

    let areaPixels = matchMargin.defs[18];

    let closestIndex = -1;
    let smallestPercentDifference = 99999.0;

    if (dlPrecise.sliceIndexArray.length >= 2) {
      for (inc = marginCount - 1; inc >= 0; inc--) {
        //biggest smallest one.
        let testAreaPixels = marginArray[inc].defs[18];
        if (testAreaPixels <= areaPixels) {
          dlPrecise.sliceIndexArray.push({
            sliceID: dlPrecise.currentCSImageID,
            marginIndex: inc,
          });
          return inc;
        }
      }
      return -1;
    }

    for (inc = 0; inc < marginCount; inc++) {
      let testAreaPixels = marginArray[inc].defs[18];
      let difference = Math.abs(areaPixels - testAreaPixels);
      let percentDifference = Math.abs(
        parseInt((difference / areaPixels) * 1000)
      );

      console.log('inc ' + inc + ' pd ' + percentDifference);
      if (percentDifference < smallestPercentDifference) {
        smallestPercentDifference = percentDifference;
        closestIndex = inc;
      }
    }

    // check if smaller is close
    if (closestIndex > 0) {
      let testAreaPixels2 = marginArray[closestIndex - 1].defs[18];
      let difference = Math.abs(areaPixels - testAreaPixels2);
      let beforePercentDifference = Math.abs(
        parseInt((difference / areaPixels) * 1000)
      );

      if (Math.abs(beforePercentDifference - smallestPercentDifference) <= 50) {
        console.log(
          'the difference ' +
            Math.abs(beforePercentDifference - smallestPercentDifference)
        );
        console.log('switch differnce ' + beforePercentDifference);
        closestIndex--;
      }
    }

    dlPrecise.sliceIndexArray.push({
      sliceID: dlPrecise.currentCSImageID,
      marginIndex: closestIndex,
    });

    return closestIndex;
  }

  ///////////////////////////////////
  drawScreenPixelMass(thisObject) {
    let margin = thisObject.marginArray[thisObject.selectedMarginIndex];

    let ctx = thisObject.drawCanvasMassViewCtx;

    thisObject.lastSelectedMargin = margin;
    let overlayDimensions = thisObject.overlayDimensions;

    let xOffset = margin.defs[marginXOffset] + overlayDimensions.x;
    let yOffset = margin.defs[marginYOffset] + overlayDimensions.y;

    if (thisObject.showOverlay == true) {
      ctx.putImageData(
        margin.overlayImageData,
        overlayDimensions.x,
        overlayDimensions.y
      );
    }

    ctx.drawImage(
      thisObject.dlPointAndClickIcons,
      thisObject.mainIconClickArea.left,
      thisObject.mainIconClickArea.top
    );

    thisObject.drawText(
      ctx,
      thisObject.dbNames[thisObject.currentDBIndex].name + '  S',
      thisObject.mainIconClickArea.left,
      thisObject.mainIconClickArea.top - profileDrawSpace,
      profileNameFont,
      iconLightBlue
    );

    if (thisObject.showMargins == true) {
      let xyPoints = margin.xyPoints;
      ctx.beginPath();

      ctx.strokeStyle = '#0000D2';

      ctx.moveTo(xyPoints[0] + xOffset, xyPoints[1] + yOffset);

      let pointCount = margin.defs[marginXYPointCount] * 2;
      let inc;
      for (inc = 2; inc < pointCount; inc += 2) {
        ctx.lineTo(xyPoints[inc] + xOffset, xyPoints[inc + 1] + yOffset);
      }

      ctx.strokeStyle = '#0000D2';

      ctx.lineWidth = 2;
      ctx.stroke();
    }

    if (thisObject.showDiams == true) {
      const diamLineWidth = 3;
      const lDiamColor = '#0fe40f';
      const SDiamColor = '#ff80ff';
      const hwFont = '20px Arial';

      thisObject.drawLine(
        ctx,
        margin.defs[marginLDXStart] + thisObject.overlayDimensions.x,
        margin.defs[marginLDYStart] + thisObject.overlayDimensions.y,
        margin.defs[marginLDXEnd] + thisObject.overlayDimensions.x,
        margin.defs[marginLDYEnd] + thisObject.overlayDimensions.y,
        diamLineWidth,
        lDiamColor
      );

      thisObject.drawLine(
        ctx,
        margin.defs[marginSDXStart] + thisObject.overlayDimensions.x,
        margin.defs[marginSDYStart] + thisObject.overlayDimensions.y,
        margin.defs[marginSDXEnd] + thisObject.overlayDimensions.x,
        margin.defs[marginSDYEnd] + thisObject.overlayDimensions.y,
        diamLineWidth,
        SDiamColor
      );

      thisObject.drawText(
        ctx,
        'LD: ' + margin.defs[marginLLengthPixel] + 'px',
        xOffset + margin.defs[marginBoundWidth] + 2,
        yOffset + 22,
        hwFont,
        lDiamColor
      );

      thisObject.drawText(
        ctx,
        'SD: ' + margin.defs[marginSLengthPixel] + 'px',
        xOffset + margin.defs[marginBoundWidth] + 2,
        yOffset + 22 * 2,
        hwFont,
        SDiamColor
      );
      thisObject.overlayDimensions.xEnd =
        xOffset + margin.defs[marginBoundWidth] + 2;
    }

    if (thisObject.showKeys == true) {
      let xPos = thisObject.mainIconClickArea.left + 2;
      let yPos =
        margin.defs[marginYOffset] +
        thisObject.overlayDimensions.y +
        margin.defs[marginBoundHeight] +
        25;

      const dColor = '#0000D2';
      const hwFont = '20px Arial';

      let keys =
        'ra ' +
        margin.defs[marginRatio] +
        ' up ' +
        margin.defs[marginUsedPercent] +
        ' ng ' +
        margin.defs[marginNormalizedGreyscale] +
        ' sp ' +
        margin.defs[marginSpiculation] +
        ' cd ' +
        margin.defs[marginCentralizedDensity] +
        ' ba ' +
        margin.defs[marginBalance] +
        ' de ' +
        margin.defs[marginDensity] +
        ' pl ' +
        margin.defs[marginPleomorphis];
      thisObject.drawText(ctx, keys, xPos, yPos, hwFont, dColor);
    }
  }

  //////////////////////////////////////////////////
  combineDirtyAreas(dirtyArea, newDirtyAreaWH) {
    if (dirtyArea == null) {
      return {
        x: newDirtyAreaWH.x,
        y: newDirtyAreaWH.y,
        width: newDirtyAreaWH.width,
        height: newDirtyAreaWH.height,
      };
    }

    let combineDirtyArea = {
      x: dirtyArea.x,
      y: dirtyArea.y,
      width: dirtyArea.width,
      height: dirtyArea.height,
    };

    if (newDirtyAreaWH.x < combineDirtyArea.x) {
      combineDirtyArea.x = newDirtyAreaWH.x;
      combineDirtyArea.width += combineDirtyArea.x - newDirtyAreaWH.x;
    }

    if (newDirtyAreaWH.y < combineDirtyArea.y) {
      combineDirtyArea.y = newDirtyAreaWH.y;
      combineDirtyArea.height += combineDirtyArea.y - newDirtyAreaWH.y;
    }

    let newEndX = newDirtyAreaWH.x + newDirtyAreaWH.width - 1;
    let comEndX = combineDirtyArea.x + combineDirtyArea.width - 1;
    if (newEndX > comEndX) {
      combineDirtyArea.width += newEndX - comEndX;
    }

    let newEndY = newDirtyAreaWH.y + newDirtyAreaWH.height - 1;
    let comEndY = combineDirtyArea.y + combineDirtyArea.height - 1;
    if (newEndY > comEndY) {
      combineDirtyArea.height += newEndY - comEndX;
    }
    return combineDirtyArea;
  }

  //////////////////////////////////////////////////
  showMassScreenPixelMode(thisObject) {
    let newDirtyArea = thisObject.getDirtyAreaSegment(thisObject);

    let oldAndNewDirtyArea = thisObject.combineDirtyAreas(
      thisObject.dirtyArea,
      newDirtyArea
    );
    thisObject.dirtyArea = null;

    let greyScalePixelPreModified = {
      pixels: thisObject.drawCanvasMassViewCtx.getImageData(
        newDirtyArea.x,
        newDirtyArea.y,
        newDirtyArea.width,
        newDirtyArea.height
      ),
      x: newDirtyArea.x,
      y: newDirtyArea.y,
      endX: newDirtyArea.x + newDirtyArea.width - 1,
      endY: newDirtyArea.y + newDirtyArea.height - 1,
    };

    thisObject.drawScreenPixelMass(thisObject);

    let screenPixels = thisObject.drawCanvasMassViewCtx.getImageData(
      oldAndNewDirtyArea.x,
      oldAndNewDirtyArea.y,
      oldAndNewDirtyArea.width,
      oldAndNewDirtyArea.height
    );

    thisObject.ctx.putImageData(
      screenPixels,
      oldAndNewDirtyArea.x,
      oldAndNewDirtyArea.y
    );

    // clear back buffer
    thisObject.drawCanvasMassViewCtx.putImageData(
      greyScalePixelPreModified.pixels,
      greyScalePixelPreModified.x,
      greyScalePixelPreModified.y
    );

    thisObject.dirtyArea = newDirtyArea;
  }

  //////////////////////////////////////////
  getXML(elementTag, xml) {
    let startTag = '<' + elementTag + '>';
    let endTag = '</' + elementTag + '>';

    let elementStart = xml.indexOf(startTag) + startTag.length;
    let elementEnd = xml.indexOf(endTag);
    return xml.substring(elementStart, elementEnd);
  }

  /////////////////////////////////////////////////////
  createLesionIDURL(fileName, baseURL) {
    return baseURL + '/' + fileName;
  }

  /////////////////////////////////////
  openWebSocket(thisObject, webSocket) {
    thisObject.webSocket = webSocket;

    thisObject.webSocket.addEventListener('error', e =>
      thisObject.socketOpenFailed(e, thisObject)
    );
    // thisObject.webSocket.addEventListener('open', thisObject.socketOpenSuccess);
    thisObject.webSocket.addEventListener('open', e => {});
    thisObject.webSocket.addEventListener('close', thisObject.socketClose);
    thisObject.webSocket.addEventListener('message', e =>
      thisObject.socketMessage(e, thisObject)
    );

    thisObject.webSocket.binaryType = 'arraybuffer';
    thisObject.waitForWebSocketConnectOrFail(1, thisObject);

    // if (modeSocket === null) modeSocket = new WebSocket('ws://127.0.0.1:3033');

    // webSocket.addEventListener('error', thisObject.socketOpenFailed);
    // webSocket.addEventListener('open', thisObject.socketOpenSuccess);
    // webSocket.addEventListener('close', thisObject.socketClose);
    // webSocket.addEventListener('message', thisObject.socketMessage);

    // webSocket.binaryType = 'arraybuffer';
    // thisObject.waitForWebSocketConnectOrFail(1, thisObject);
  }

  ///////////////////////////////////////
  waitForWebSocketConnectOrFail(secondsToWait, thisObject) {
    thisObject.secondsWaited = 0;
    thisObject.secondsToWait = secondsToWait;
    thisObject.socketConnectTimer(thisObject);
  }

  ////////////////////////////////
  socketIsReady() {
    //console.log("socket is ready");
  }

  ///////////////////////////////////////
  drawPngOnCanvasPixels(image, xPos, yPos, width, height) {
    let offScreen = new OffscreenCanvas(width, height);
    let ctx = offScreen.getContext('2d');
    ctx.drawImage(image, 0, 0, width, height);

    let pixels = ctx.getImageData(0, 0, width, height);
    dlPrecise.ctx.putImageData(pixels, xPos, yPos);
  }

  //////////////////////////////
  checkInAreaAndProcess(imageXY, thisObject) {
    let mainIconClickArea = thisObject.mainIconClickArea;
    if (
      imageXY.x >= mainIconClickArea.left &&
      imageXY.x < mainIconClickArea.right &&
      imageXY.y >= mainIconClickArea.top &&
      imageXY.y < mainIconClickArea.bottom &&
      thisObject.dropDownMenuShowing == noDropdownMenu
    ) {
      let buttonIndex = thisObject.getButtonIndexHorizontal(
        mainIconClickArea,
        imageXY
      );
      let areaRect;
      let leftTopRawXY;
      let rightBotRawXY;
      let rawWidth;
      let rawHeight;

      switch (buttonIndex) {
        case 0: {
          thisObject.dropDownMenuClickArea = {
            left: mainIconClickArea.left,
            right: mainIconClickArea.left + screenIconsWidth,
            top: mainIconClickArea.top + dropDownMenuYOffset,
            bottom:
              mainIconClickArea.top +
              dropDownMenuYOffset +
              screenIconsHeightFour,
          };

          areaRect = thisObject.dropDownMenuClickArea;

          if (thisObject.screenPixelMode == false) {
            // grab raw pixel before overwrithe.
            leftTopRawXY = cornerstone.pixelToCanvas(thisObject.element, {
              x: areaRect.left,
              y: areaRect.top,
            });
            rightBotRawXY = cornerstone.pixelToCanvas(thisObject.element, {
              x: areaRect.right,
              y: areaRect.bottom,
            });
          } else {
            leftTopRawXY = { x: areaRect.left, y: areaRect.top };
            rightBotRawXY = { x: areaRect.right, y: areaRect.bottom };
          }

          rawWidth = rightBotRawXY.x - leftTopRawXY.x + 3; // 3 rounding error
          rawHeight = rightBotRawXY.y - leftTopRawXY.y + 3;

          thisObject.preDropDownPixels = {
            pixels: thisObject.ctx.getImageData(
              leftTopRawXY.x,
              leftTopRawXY.y,
              rawWidth,
              rawHeight
            ),
            x: leftTopRawXY.x,
            y: leftTopRawXY.y,
          };

          if (thisObject.inEditPointMode == false) {
            if (thisObject.screenPixelMode == true) {
              let image =
                thisObject.screenDropDownEditOff[thisObject.screenIconIndex];
              thisObject.drawPngOnCanvasPixels(
                image,
                areaRect.left,
                areaRect.top,
                image.width,
                image.height
              );
            } else {
              thisObject.ctx.drawImage(
                thisObject.screenDropDownEditOff[thisObject.screenIconIndex],
                areaRect.left,
                areaRect.top
              );
            }
          } else {
            if (thisObject.screenPixelMode == true) {
              let image = thisObject.screenDropDown[thisObject.screenIconIndex];
              thisObject.drawPngOnCanvasPixels(
                image,
                areaRect.left,
                areaRect.top,
                image.width,
                image.height
              );
            } else {
              thisObject.ctx.drawImage(
                thisObject.screenDropDown[thisObject.screenIconIndex],
                areaRect.left,
                areaRect.top
              );
            }
          }
          thisObject.dropDownMenuShowing = screenDropdownMenu;

          break;
        }
        case 1: {
          thisObject.dropDownMenuClickArea = {
            left: mainIconClickArea.left + setupIconsXOffset,
            right:
              mainIconClickArea.left + setupIconsXOffset + mainIconButtonWidth,
            top: mainIconClickArea.top + dropDownMenuYOffset,
            bottom:
              mainIconClickArea.top +
              dropDownMenuYOffset +
              screenIconsHeightFive,
          };

          areaRect = thisObject.dropDownMenuClickArea;

          // grab raw pixel before overwrithe.
          if (thisObject.screenPixelMode == false) {
            // grab raw pixel before overwrithe.
            leftTopRawXY = cornerstone.pixelToCanvas(thisObject.element, {
              x: areaRect.left,
              y: areaRect.top,
            });
            rightBotRawXY = cornerstone.pixelToCanvas(thisObject.element, {
              x: areaRect.right,
              y: areaRect.bottom,
            });
          } else {
            leftTopRawXY = { x: areaRect.left, y: areaRect.top };
            rightBotRawXY = { x: areaRect.right, y: areaRect.bottom };
          }

          rawWidth = rightBotRawXY.x - leftTopRawXY.x + 3; // 3 rounding error
          rawHeight = rightBotRawXY.y - leftTopRawXY.y + 3;

          thisObject.preDropDownPixels = {
            pixels: thisObject.ctx.getImageData(
              leftTopRawXY.x,
              leftTopRawXY.y,
              rawWidth,
              rawHeight
            ),
            x: leftTopRawXY.x,
            y: leftTopRawXY.y,
          };

          if (thisObject.screenPixelMode == true) {
            let image = thisObject.setUpDropDown[thisObject.setUpIconIndex];
            thisObject.drawPngOnCanvasPixels(
              image,
              areaRect.left,
              areaRect.top,
              image.width,
              image.height
            );
          } else {
            thisObject.ctx.drawImage(
              thisObject.setUpDropDown[thisObject.setUpIconIndex],
              areaRect.left,
              areaRect.top
            );
          }
          thisObject.dropDownMenuShowing = setupDropdownMenu;
          break;
        }
        case 2: {
          thisObject.dropDownMenuClickArea = {
            left: mainIconClickArea.left + setupIconsXOffset * 2,
            right:
              mainIconClickArea.left +
              setupIconsXOffset * 2 +
              mainIconButtonWidth,
            top: mainIconClickArea.top + dropDownMenuYOffset,
            bottom:
              mainIconClickArea.top +
              dropDownMenuYOffset +
              screenIconsHeightFour,
          };

          areaRect = thisObject.dropDownMenuClickArea;

          // grab raw pixel before overwrithe.
          if (thisObject.screenPixelMode == false) {
            // grab raw pixel before overwrithe.
            leftTopRawXY = cornerstone.pixelToCanvas(thisObject.element, {
              x: areaRect.left,
              y: areaRect.top,
            });
            rightBotRawXY = cornerstone.pixelToCanvas(thisObject.element, {
              x: areaRect.right,
              y: areaRect.bottom,
            });
          } else {
            leftTopRawXY = { x: areaRect.left, y: areaRect.top };
            rightBotRawXY = { x: areaRect.right, y: areaRect.bottom };
          }

          rawWidth = rightBotRawXY.x - leftTopRawXY.x + 3; // 3 rounding error
          rawHeight = rightBotRawXY.y - leftTopRawXY.y + 3;

          thisObject.preDropDownPixels = {
            pixels: thisObject.ctx.getImageData(
              leftTopRawXY.x,
              leftTopRawXY.y,
              rawWidth,
              rawHeight
            ),
            x: leftTopRawXY.x,
            y: leftTopRawXY.y,
          };

          if (thisObject.screenPixelMode == true) {
            let image = thisObject.dbDropDown[dbButtons];
            thisObject.drawPngOnCanvasPixels(
              image,
              areaRect.left,
              areaRect.top,
              image.width,
              image.height
            );
          } else {
            thisObject.ctx.drawImage(
              thisObject.dbDropDown[dbButtons],
              areaRect.left,
              areaRect.top
            );
          }
          thisObject.dropDownMenuShowing = dbDropdownMenu;
          break;
        }
      }
    } else {
      // if dropdown drawn, clear it.
      if (thisObject.dropDownMenuShowing != noDropdownMenu) {
        let dropDownMenuClickArea = thisObject.dropDownMenuClickArea;
        if (
          imageXY.x < dropDownMenuClickArea.left ||
          imageXY.x > dropDownMenuClickArea.right ||
          imageXY.y < dropDownMenuClickArea.top - dropDownMenuYOffset ||
          imageXY.y > dropDownMenuClickArea.bottom
        ) {
          thisObject.dropDownMenuShowing = noDropdownMenu;
          thisObject.ctx.putImageData(
            thisObject.preDropDownPixels.pixels,
            thisObject.preDropDownPixels.x,
            thisObject.preDropDownPixels.y
          );
          thisObject.preDropDownPixels = null;
        }
      }
    }
  }

  ////////////////////////////////////
  getButtonIndexHorizontal(areaRect, imageXY) {
    if (areaRect == null) {
      return -1;
    }

    if (
      imageXY.x >= areaRect.left &&
      imageXY.x < areaRect.right &&
      imageXY.y >= areaRect.top &&
      imageXY.y < areaRect.bottom
    ) {
      let relativeXPos = imageXY.x - areaRect.left;

      if (relativeXPos < 0) {
        return -1;
      }

      let buttonIndex = parseInt(relativeXPos / mainIconButtonWidth);

      let startGap = buttonIndex * mainIconButtonWidth + screenIconsWidth;

      if (relativeXPos < startGap) {
        // not on button gap
        return buttonIndex;
      }
    }
    return -1;
  }

  ////////////////////////////////////
  getButtonIndexVertical(areaRect, imageXY, buttonHeight) {
    if (areaRect == null) {
      return -1;
    }

    if (
      imageXY.x >= areaRect.left &&
      imageXY.x < areaRect.right &&
      imageXY.y >= areaRect.top &&
      imageXY.y < areaRect.bottom
    ) {
      let relativeYPos = imageXY.y - areaRect.top;

      if (relativeYPos < 0) {
        return -1;
      }

      return parseInt(relativeYPos / buttonHeight);
    }
    return -1;
  }

  ////////////////////////////////
  editImagePoint(thisObject) {
    if (thisObject.inEditPointMode == false) {
      thisObject.dlCanvas.style.cursor = "url('cursor.cur'),default";
      thisObject.inEditPointMode = true;
    } else {
      thisObject.inEditPointMode = false;
      thisObject.dlCanvas.style.cursor = 'default';
    }
  }

  /////////////////////////////////
  drawWHCircle(xPos, yPos, radius, thisObject) {
    let widthHeight = radius * 2 + 1; // 1 for pixel rounding

    // widthHeight++;//  needs to be one more pixel circle has odd center point.
    let xRect = xPos - radius;
    let yRect = yPos - radius;
    let circleDrawCanvasMassView = new OffscreenCanvas(
      widthHeight,
      widthHeight
    );
    let ctx = circleDrawCanvasMassView.getContext('2d');

    thisObject.beforeCircleBackGroundPixels = {
      pixels: thisObject.ctx.getImageData(
        xRect,
        yRect,
        widthHeight,
        widthHeight
      ),
      x: xRect,
      y: yRect,
    };

    ctx.putImageData(thisObject.beforeCircleBackGroundPixels.pixels, 0, 0);

    ctx.beginPath();
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.arc(radius, radius, radius, 0, 2 * Math.PI);
    ctx.fill();

    let transCirclepixels = ctx.getImageData(0, 0, widthHeight, widthHeight);
    thisObject.ctx.putImageData(transCirclepixels, xRect, yRect);
    return radius;
  }

  //////////////////////////////
  clearSegmentScreenPixelDisplay() {
    if (dlPrecise.dirtyArea == null) {
      return;
    }

    let dirtyArea = dlPrecise.dirtyArea;

    let screenPixels = dlPrecise.drawCanvasMassViewCtx.getImageData(
      dirtyArea.x,
      dirtyArea.y,
      dirtyArea.width,
      dirtyArea.height
    );

    dlPrecise.ctx.putImageData(screenPixels, dirtyArea.x, dirtyArea.y);

    dlPrecise.dirtyArea = null;
  }

  ////////////////////////////
  processButtonClick(event, thisObject) {
    let pt = { x: event.offsetX, y: event.offsetY };

    let imageXY;

    if (thisObject.screenPixelMode == true) {
      imageXY = pt;
    } else {
      imageXY = cornerstone.canvasToPixel(thisObject.element, pt);
    }

    let buttonIndex = thisObject.getButtonIndexVertical(
      thisObject.dropDownMenuClickArea,
      imageXY,
      screenIconButtonHeight
    );

    if (buttonIndex < 0) {
      // if here clear screen over stuff.
      if (thisObject.screenPixelMode == true) {
        thisObject.clearSegmentScreenPixelDisplay();
      } else {
        thisObject.clearLastDrawnArea(thisObject);
      }

      if (thisObject.marginArray != null) {
        thisObject.marginArray.splice(0, thisObject.marginCount);
        thisObject.selectedMarginIndex = -1;
        thisObject.marginCount = 0;
        //thisObject.lastImageDataUpperLeftXY = null;
        thisObject.dlCanvas.style.cursor = 'none';
      }
      thisObject.processingRequest = false;
      thisObject.inMassViewMode = true;
      return;
    }

    switch (thisObject.dropDownMenuShowing) {
      case screenDropdownMenu: {
        // Choose screen dropdown Menuw
        switch (buttonIndex) {
          case 0: {
            if (thisObject.showDiams == true) {
              thisObject.showDiams = false;
            } else {
              thisObject.showDiams = true;
            }
            break;
          }
          case 1: {
            if (thisObject.showMargins == true) {
              thisObject.showMargins = false;
            } else {
              thisObject.showMargins = true;
            }
            break;
          }
          case 2: {
            if (thisObject.showOverlay == true) {
              thisObject.showOverlay = false;
            } else {
              thisObject.showOverlay = true;
            }
            break;
          }
          case 3: {
            thisObject.showOverlay = false;
            thisObject.editImagePoint(thisObject);
            break;
          }
        }

        if (thisObject.screenPixelMode == true) {
          thisObject.ctx.putImageData(
            thisObject.preDropDownPixels.pixels,
            thisObject.preDropDownPixels.x,
            thisObject.preDropDownPixels.y
          );
          thisObject.preDropDownPixels = null;
          thisObject.dropDownMenuShowing = noDropdownMenu;
          thisObject.setScreenDropDownImage(thisObject);
          thisObject.showMassScreenPixelMode(thisObject);
        } else {
          thisObject.dropDownMenuShowing = noDropdownMenu;
          thisObject.setScreenDropDownImage(thisObject);
          thisObject.showMass(thisObject);
        }

        if (buttonIndex != 3) {
          thisObject.processingRequest = false;
        } else {
          console.log('left show mass in edit pt mode');
        }
        break;
      }
      case setupDropdownMenu: {
        let canvasXY;
        let imageXY;
        switch (buttonIndex) {
          case 0: {
            imageXY = {
              x: thisObject.dropDownMenuClickArea.right,
              y: thisObject.dropDownMenuClickArea.top,
            };

            thisObject.ctx.putImageData(
              thisObject.preDropDownPixels.pixels,
              thisObject.preDropDownPixels.x,
              thisObject.preDropDownPixels.y
            );
            thisObject.preDropDownPixels = null;
            thisObject.dropDownMenuShowing = noDropdownMenu;

            if (thisObject.screenPixelMode == true) {
              canvasXY = imageXY;
            } else {
              canvasXY = cornerstone.pixelToCanvas(thisObject.element, imageXY);
            }

            let bodyRect = document.body.getBoundingClientRect();
            let viewPRect = thisObject.dlCanvas.getBoundingClientRect();

            let leftOffset = viewPRect.left - bodyRect.left;
            let topOffset = viewPRect.top - bodyRect.top;

            thisObject.buildAndDisplayLesionDBSelect(
              thisObject.dbNames,
              canvasXY.x + leftOffset,
              canvasXY.y + topOffset,
              null
            );

            return;
            break;
          }
          case 1: {
            if (thisObject == null) {
              return;
            }

            let element = thisObject.element;
            let screenPixelMode = thisObject.screenPixelMode;

            // if here clear screen over stuff.
            if (thisObject.screenPixelMode == true) {
              if (thisObject.preDropDownPixels != null) {
                thisObject.ctx.putImageData(
                  thisObject.preDropDownPixels.pixels,
                  thisObject.preDropDownPixels.x,
                  thisObject.preDropDownPixels.y
                );
                thisObject.preDropDownPixels = null;
                thisObject.clearSegmentScreenPixelDisplay();
              }
            } else {
              // if here clear screen over stuff.
              thisObject.clearLastDrawnArea(thisObject);
            }

            let dbObject = thisObject.dbNames[thisObject.currentDBIndex];

            let massViewWH = dbObject.mView;
            let segWH = dbObject.seg;

            if (screenPixelMode == true) {
              screenPixelMode = false;
            } else {
              screenPixelMode = true;
            }

            let dbIndex = thisObject.currentDBIndex;

            if (clearDLPrecise() == false) {
              return;
            }

            dlPreciseConnectTrys = 0;
            thisObject = new DLPrecise(
              element,
              screenPixelMode,
              massViewWH,
              segWH,
              dbIndex
            );
            return;
            break;
          }
          case 2: {
            if (thisObject.postProcess == false) {
              thisObject.postProcess = true;
            } else {
              thisObject.postProcess = false;
            }

            if (thisObject.screenPixelMode == true) {
              thisObject.ctx.putImageData(
                thisObject.preDropDownPixels.pixels,
                thisObject.preDropDownPixels.x,
                thisObject.preDropDownPixels.y
              );
              thisObject.preDropDownPixels = null;
              thisObject.dropDownMenuShowing = noDropdownMenu;
              thisObject.setSetupDropDownImage(thisObject);
              thisObject.processingRequest = false;
              return;
            }
            break;
          }
          case 3: {
            if (
              thisObject.marginArray == null ||
              thisObject.marginArray.length <= 0
            ) {
              return;
            }

            let margin = thisObject.marginArray[thisObject.selectedMarginIndex];

            let circleCenter = {
              x:
                margin.defs[marginXOffset] +
                margin.defs[marginBoundWidth] / 2 +
                thisObject.overlayDimensions.x,
              y:
                margin.defs[marginYOffset] +
                margin.defs[marginBoundHeight] / 2 +
                thisObject.overlayDimensions.y,
            };

            let bodyRect = document.body.getBoundingClientRect();
            let viewPRect = thisObject.dlCanvas.getBoundingClientRect();

            let leftOffset = viewPRect.left - bodyRect.left;
            let topOffset = viewPRect.top - bodyRect.top;

            // if here clear screen over stuff.

            let widthHightPixels;
            if (thisObject.screenPixelMode == true) {
              thisObject.clearSegmentScreenPixelDisplay();
              canvasXY = circleCenter;
              widthHightPixels = thisObject.massViewWH;
            } else {
              canvasXY = cornerstone.pixelToCanvas(
                thisObject.element,
                circleCenter
              );
              thisObject.clearLastDrawnArea(thisObject);
              thisObject.getMagnification(thisObject.theMag, thisObject);
              widthHightPixels =
                thisObject.theMag.screen * thisObject.massViewWH;
            }

            thisObject.inMassViewMode = true;
            thisObject.dlCanvas.style.cursor = 'default';

            let halfScreenWH = widthHightPixels / 2;

            thisObject.activeBitmapWidthHeightTable = thisObject.buildAndDisplayBitmapWidthHeight(
              canvasXY.x + leftOffset + halfScreenWH + 10,
              canvasXY.y + topOffset - halfScreenWH,
              thisObject
            );
            let radius = thisObject.drawWHCircle(
              canvasXY.x,
              canvasXY.y,
              (widthHightPixels + 1) / 2,
              thisObject
            );

            thisObject.activeBitmapWidthHeightTable.lastCanvasXYRad = {
              x: canvasXY.x,
              y: canvasXY.y,
              rad: radius,
              startDragX: -1,
              startDragY: -1,
              massViewSelected: true,
            };

            return;
            break;
          }
          case 4: {
            if (thisObject.showKeys == true) {
              thisObject.showKeys = false;
            } else {
              thisObject.showKeys = true;
            }
            break;
          }
        }

        thisObject.dropDownMenuShowing = noDropdownMenu;
        thisObject.setSetupDropDownImage(thisObject);
        if (thisObject.screenPixelMode == true) {
          thisObject.ctx.putImageData(
            thisObject.preDropDownPixels.pixels,
            thisObject.preDropDownPixels.x,
            thisObject.preDropDownPixels.y
          );
          thisObject.preDropDownPixels = null;
          thisObject.dropDownMenuShowing = noDropdownMenu;
          thisObject.setScreenDropDownImage(thisObject);
          thisObject.showMassScreenPixelMode(thisObject);
        } else {
          thisObject.showMass(thisObject);
        }
        thisObject.processingRequest = false;
        break;
      }
      case dbDropdownMenu: {
        switch (buttonIndex) {
          case 0: {
            console.log('base URI ' + thisObject.dlCanvas.baseURI);

            thisObject.lesionSearchDLPreciseLDB3();

            thisObject.ctx.putImageData(
              thisObject.preDropDownPixels.pixels,
              thisObject.preDropDownPixels.x,
              thisObject.preDropDownPixels.y
            );
            thisObject.preDropDownPixels = null;
            thisObject.dropDownMenuShowing = noDropdownMenu;
            if (thisObject.screenPixelMode == true) {
              //    thisObject.showMassScreenPixelMode();
            } else {
              thisObject.showMass();
            }

            break;
          }
          case 1: {
            console.log('do add profile request');

            thisObject.ctx.putImageData(
              thisObject.preDropDownPixels.pixels,
              thisObject.preDropDownPixels.x,
              thisObject.preDropDownPixels.y
            );
            thisObject.preDropDownPixels = null;
            thisObject.dropDownMenuShowing = noDropdownMenu;
            if (thisObject.screenPixelMode == true) {
              //thisObject.showMassScreenPixelMode();
            } else {
              thisObject.showMass();
            }
            thisObject.doAddMarginProfile();
            // thisObject.processingRequest = false;
            break;
          }
          case 2: {
            thisObject.ctx.putImageData(
              thisObject.preDropDownPixels.pixels,
              thisObject.preDropDownPixels.x,
              thisObject.preDropDownPixels.y
            );
            thisObject.preDropDownPixels = null;
            thisObject.dropDownMenuShowing = noDropdownMenu;
            console.log('do select profile request');
            thisObject.processingRequest = false;
            break;
          }
          case 3: {
            thisObject.uploadLesionToDLPreciseLDB3();

            thisObject.ctx.putImageData(
              thisObject.preDropDownPixels.pixels,
              thisObject.preDropDownPixels.x,
              thisObject.preDropDownPixels.y
            );
            thisObject.preDropDownPixels = null;
            thisObject.dropDownMenuShowing = noDropdownMenu;
            if (thisObject.screenPixelMode == true) {
              // thisObject.showMassScreenPixelMode();
            } else {
              thisObject.showMass();
            }
            thisObject.processingRequest = false;
            break;
          }
        }
      }
    }
  }

  ///////////////////////////////////////
  doModifyMargin(imageXY, thisObject) {
    var myTestIDName = thisObject.viewportId;
    var params = new Uint32Array(4);
    params[0] = 4; // command
    params[1] = thisObject.selectedMarginIndex; // selected Margin.
    params[2] = parseInt(imageXY.x) - thisObject.overlayDimensions.x;
    params[3] = parseInt(imageXY.y) - thisObject.overlayDimensions.y;
    thisObject.webSocket.send(params);
    thisObject.webSocket.send(myTestIDName);
  }

  ////////////////////////////////////////
  lesionSearchDLPreciseLDB3() {
    dlPrecise.processingRequest = true;
    var myTestIDName = 'testIDName01';
    var params = new Uint32Array(2);
    params[0] = 7; // command
    params[1] = dlPrecise.selectedMarginIndex; // selected Margin.
    dlPrecise.webSocket.send(params);
    dlPrecise.webSocket.send(myTestIDName);
    dlPrecise.webSocket.send(dlPrecise.dbNames[dlPrecise.currentDBIndex].name);
  }

  ////////////////////////////////////////
  uploadLesionToDLPreciseLDB3() {
    dlPrecise.processingRequest = true;
    var myTestIDName = 'testIDName01';
    var params = new Uint32Array(2);
    params[0] = 5; // command
    params[1] = dlPrecise.selectedMarginIndex; // selected Margin.
    dlPrecise.webSocket.send(params);
    dlPrecise.webSocket.send(myTestIDName);
    dlPrecise.webSocket.send(dlPrecise.dbNames[dlPrecise.currentDBIndex].name);
  }
  ////////////////////////////////////////
  processEditXYPoint(event, thisObject) {
    var pt = { x: event.offsetX, y: event.offsetY };

    var imageXY;

    if (thisObject.screenPixelMode == true) {
      imageXY = pt;
    } else {
      imageXY = cornerstone.canvasToPixel(thisObject.element, pt);
    }
    thisObject.doModifyMargin(imageXY, thisObject);
  }

  ///////////////////////////////
  getMagnification(theMag, thisObject) {
    const testDistance1 = { x: 50, y: 0 };

    const testImageXY1 = cornerstone.pixelToCanvas(
      thisObject.element,
      testDistance1
    );

    const testDistance2 = { x: 0, y: 0 };
    const testImageXY2 = cornerstone.pixelToCanvas(
      thisObject.element,
      testDistance2
    );

    let difference = Math.abs(testImageXY2.x - testImageXY1.x);

    theMag.screen = difference / 50;
    theMag.source = 50 / difference;
    console.log('THE MAG', theMag);
  }

  ///////////////////////////////////////
  setCanvasValid() {
    dlPrecise.drawCanvasMassView = new OffscreenCanvas(
      dlPrecise.dlCanvas.width,
      dlPrecise.dlCanvas.height
    );
    dlPrecise.drawCanvasMassViewCtx = dlPrecise.drawCanvasMassView.getContext(
      '2d'
    );
    let pixels = dlPrecise.ctx.getImageData(
      0,
      0,
      dlPrecise.dlCanvas.width,
      dlPrecise.dlCanvas.height
    );
    dlPrecise.drawCanvasMassViewCtx.putImageData(pixels, 0, 0);
    console.log('greyscale Pixel cleared 01');
    dlPrecise.backBufferCanvasValid = true;

    if (dlPrecise.lastMouseMoveEvent != null) {
      if (dlPrecise.inMassViewMode == false) {
        //console.log("did mass segment");

        dlPrecise.doOneClickSegementationScreenPixels(
          dlPrecise.lastSelectedMargin
        );
      } else {
        dlPrecise.processMouseMoved(dlPrecise.lastMouseMoveEvent);
      }
      //dlPrecise.lastMouseMoveEvent = null;
    }
  }

  ///////////////////////////////////////////
  clearMassViewArea(thisObject) {
    if (thisObject.beforeScreenPixelModeArea == null) {
      return;
    }

    let beforeScreenPixelModeArea = thisObject.beforeScreenPixelModeArea;

    let dirtyPixels = thisObject.drawCanvasMassViewCtx.getImageData(
      beforeScreenPixelModeArea.x,
      beforeScreenPixelModeArea.y,
      beforeScreenPixelModeArea.endX - beforeScreenPixelModeArea.x + 1,
      beforeScreenPixelModeArea.endY - beforeScreenPixelModeArea.y + 1
    );

    thisObject.ctx.putImageData(
      dirtyPixels,
      beforeScreenPixelModeArea.x,
      beforeScreenPixelModeArea.y
    );
  }
  //////////////////////////////////////////////
  processMouseUp(event, thisObject) {
    if (thisObject == null) {
      return;
    }

    if (thisObject.processingRequest == true) {
      // check if processing edit request
      if (thisObject.inEditPointMode == true) {
        if (thisObject.dropDownMenuShowing == noDropdownMenu) {
          console.log('do process Edit XY Point');
          thisObject.processEditXYPoint(event, thisObject);
        } else {
          let pt = { x: event.offsetX, y: event.offsetY };
          let imageXY;
          if (thisObject.screenPixelMode == true) {
            imageXY = pt;
          } else {
            imageXY = cornerstone.canvasToPixel(thisObject.element, pt);
          }

          let buttonIndex = thisObject.getButtonIndexVertical(
            thisObject.dropDownMenuClickArea,
            imageXY,
            screenIconButtonHeight
          );

          if (buttonIndex != 3) {
            return;
          }
          thisObject.dropDownMenuShowing = noDropdownMenu;
          thisObject.ctx.putImageData(
            thisObject.preDropDownPixels.pixels,
            thisObject.preDropDownPixels.x,
            thisObject.preDropDownPixels.y
          );
          thisObject.preDropDownPixels = null;
          thisObject.inEditPointMode = false;
          thisObject.dlCanvas.style.cursor = 'default';
          thisObject.processingRequest = false;
        }
        return;
      }
      console.log('ignore mouse up');
      return;
    }

    if (event.button == 2) {
      thisObject.rightMouseDown = false;
      return;
    }

    thisObject.processingRequest = true;

    if (thisObject.inMassViewMode == true) {
      if (thisObject.screenPixelMode == true) {
        thisObject.clearMassViewArea(thisObject);
        thisObject.inMassViewMode = false;
        thisObject.dlCanvas.style.cursor = 'default';

        thisObject.sliceIndexArray = new Array();
        thisObject.sliceIndexArray.push({
          sliceID: thisObject.currentCSImageID,
          marginIndex: 0,
        });
        thisObject.doOneClickSegementationScreenPixels(null);
      } else {
        if (thisObject.preWriteImagePixels != null) {
          thisObject.inMassViewMode = false;
          thisObject.dlCanvas.style.cursor = 'default';
          thisObject.doDLPointAndClick(thisObject);
        }
      }
    } else {
      console.log('**** process button click');
      thisObject.processButtonClick(event, thisObject);
    }
  }

  ////////////////////////////////////
  processMouseDown(e, thisObject) {
    if (thisObject.processingRequest == true) {
      if (thisObject.activeBitmapWidthHeightTable != null) {
        let lastCanvasXYRad =
          thisObject.activeBitmapWidthHeightTable.lastCanvasXYRad;
        lastCanvasXYRad.startDragX = e.offsetX;
        lastCanvasXYRad.startDragY = e.offsetY;
      }
      return;
    }
    thisObject.rightMouseDown = true;
  }

  /////////////////////////
  getDistanceTwoPoints(x1, x2, y1, y2) {
    return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2));
  }

  ////////////////////////////////
  checkForSettingWidthHeightBitmap(e, thisObject) {
    if (thisObject.activeBitmapWidthHeightTable != null) {
      let table = thisObject.activeBitmapWidthHeightTable;

      if (e.buttons != 0) {
        e.stopImmediatePropagation();

        let lastCanvasXYRad = table.lastCanvasXYRad;

        // shrink or grow.
        let startPointDistance = parseInt(
          thisObject.getDistanceTwoPoints(
            lastCanvasXYRad.x,
            lastCanvasXYRad.startDragX,
            lastCanvasXYRad.y,
            lastCanvasXYRad.startDragY
          )
        );

        let endPointDistance = parseInt(
          thisObject.getDistanceTwoPoints(
            lastCanvasXYRad.x,
            e.offsetX,
            lastCanvasXYRad.y,
            e.offsetY
          )
        );

        if (endPointDistance == startPointDistance) {
          return;
        }

        let distance = Math.abs(endPointDistance - startPointDistance); // is radius

        if (endPointDistance < startPointDistance) {
          distance *= -1;
        }

        let newRadius = lastCanvasXYRad.rad + distance;
        if (newRadius < 15) {
          newRadius = 15;
        }

        while (1) {
          if (
            lastCanvasXYRad.x + newRadius <= 0 ||
            lastCanvasXYRad.y + newRadius <= 0 ||
            lastCanvasXYRad.x + newRadius >= thisObject.dlCanvas.width ||
            lastCanvasXYRad.y + newRadius >= thisObject.dlCanvas.height
          ) {
            newRadius--;
            continue;
          }
          break;
        }

        if (lastCanvasXYRad.rad == newRadius) {
          return;
        }

        lastCanvasXYRad.rad = newRadius;

        thisObject.drawLastPreCirclePixels(thisObject);
        thisObject.drawWHCircle(
          lastCanvasXYRad.x,
          lastCanvasXYRad.y,
          lastCanvasXYRad.rad,
          thisObject
        );

        let sourcePixelLen =
          '' + parseInt(newRadius * 2 * thisObject.theMag.source) + 'px';
        if (lastCanvasXYRad.massViewSelected == true) {
          table.massViewWHCell.innerHTML = sourcePixelLen;
        } else {
          table.pointAndClickWHCell.innerHTML = sourcePixelLen;
        }

        lastCanvasXYRad.startDragX = e.offsetX;
        lastCanvasXYRad.startDragY = e.offsetY;
      }
    }
  }
  ////////////////////////////////////////
  checkForTurnOffEditPointMode(imageXY, thisObject) {
    let mainIconClickArea = thisObject.mainIconClickArea;
    if (
      imageXY.x >= mainIconClickArea.left &&
      imageXY.x < mainIconClickArea.right &&
      imageXY.y >= mainIconClickArea.top &&
      imageXY.y < mainIconClickArea.bottom &&
      thisObject.dropDownMenuShowing == noDropdownMenu
    ) {
      let buttonIndex = thisObject.getButtonIndexHorizontal(
        mainIconClickArea,
        imageXY
      );
      let areaRect;
      let leftTopRawXY;
      let rightBotRawXY;
      let rawWidth;
      let rawHeight;

      if (buttonIndex == 0) {
        thisObject.dropDownMenuClickArea = {
          left: mainIconClickArea.left,
          right: mainIconClickArea.left + screenIconsWidth,
          top: mainIconClickArea.top + dropDownMenuYOffset,
          bottom:
            mainIconClickArea.top + dropDownMenuYOffset + screenIconsHeightFour,
        };
        areaRect = thisObject.dropDownMenuClickArea;

        // grab raw pixel before overwrithe.
        if (thisObject.screenPixelMode == false) {
          // grab raw pixel before overwrithe.
          leftTopRawXY = cornerstone.pixelToCanvas(thisObject.element, {
            x: areaRect.left,
            y: areaRect.top,
          });
          rightBotRawXY = cornerstone.pixelToCanvas(thisObject.element, {
            x: areaRect.right,
            y: areaRect.bottom,
          });
        } else {
          leftTopRawXY = { x: areaRect.left, y: areaRect.top };
          rightBotRawXY = { x: areaRect.right, y: areaRect.bottom };
        }

        rawWidth = rightBotRawXY.x - leftTopRawXY.x + 3; // 3 rounding error
        rawHeight = rightBotRawXY.y - leftTopRawXY.y + 3;

        thisObject.preDropDownPixels = {
          pixels: thisObject.ctx.getImageData(
            leftTopRawXY.x,
            leftTopRawXY.y,
            rawWidth,
            rawHeight
          ),
          x: leftTopRawXY.x,
          y: leftTopRawXY.y,
        };

        if (thisObject.screenPixelMode == true) {
          let image = thisObject.screenDropDown[thisObject.screenIconIndex];
          thisObject.drawPngOnCanvasPixels(
            image,
            areaRect.left,
            areaRect.top,
            image.width,
            image.height
          );
        } else {
          thisObject.ctx.drawImage(
            thisObject.screenDropDown[thisObject.screenIconIndex],
            areaRect.left,
            areaRect.top
          );
          // thisObject.ctx.drawImage(thisObject.screenDropDownEditOff[thisObject.screenIconIndex],
          // areaRect.left,areaRect.top);
        }
        thisObject.dropDownMenuShowing = screenDropdownMenu;

        return;
      }
    }
    // if dropdown drawn, clear it.
    if (thisObject.dropDownMenuShowing != noDropdownMenu) {
      let dropDownMenuClickArea = thisObject.dropDownMenuClickArea;
      if (
        imageXY.x < dropDownMenuClickArea.left ||
        imageXY.x > dropDownMenuClickArea.right ||
        imageXY.y < dropDownMenuClickArea.top - dropDownMenuYOffset ||
        imageXY.y > dropDownMenuClickArea.bottom
      ) {
        thisObject.dropDownMenuShowing = noDropdownMenu;
        thisObject.ctx.putImageData(
          thisObject.preDropDownPixels.pixels,
          thisObject.preDropDownPixels.x,
          thisObject.preDropDownPixels.y
        );
        thisObject.preDropDownPixels = null;
      }
    }
  }
  //////////////
  processMouseMoved(e, thisObject) {
    if (thisObject.processingRequest == true) {
      // are we process and edit request and in edit
      if (thisObject.inEditPointMode == true) {
        let pt = { x: e.offsetX, y: e.offsetY };
        let imageXY;

        if (thisObject.screenPixelMode == true) {
          imageXY = pt;
        } else {
          imageXY = cornerstone.canvasToPixel(thisObject.element, pt);
        }
        thisObject.checkForTurnOffEditPointMode(imageXY, thisObject);
        return;
      }
      thisObject.checkForSettingWidthHeightBitmap(e, thisObject);
      return;
    }

    thisObject.lastMouseMoveEvent = e;

    // if mouse down not us ignore.
    if (e.buttons != 0) {
      return;
    }

    if (
      thisObject.screenPixelMode == true &&
      thisObject.backBufferCanvasValid == false
    ) {
      thisObject.setCanvasValid();
      return;
    }

    var pt = { x: e.offsetX, y: e.offsetY };
    var imageXY;

    if (thisObject.screenPixelMode == true) {
      imageXY = pt;
    } else {
      imageXY = cornerstone.canvasToPixel(thisObject.element, pt);
    }

    if (thisObject.inMassViewMode == false) {
      // check if have active area.
      if (thisObject.mainIconClickArea != null) {
        thisObject.checkInAreaAndProcess(imageXY, thisObject);
      }
      return;
    }

    if (thisObject.screenPixelMode == false) {
      if (
        imageXY.x < 0 ||
        imageXY.y < 0 ||
        imageXY.x >= thisObject.ctImage.width ||
        imageXY.y >= thisObject.ctImage.height
      ) {
        return;
      }
    } else {
      if (
        imageXY.x < 0 ||
        imageXY.y < 0 ||
        imageXY.x >= thisObject.dlCanvas.width ||
        imageXY.y >= thisObject.dlCanvas.height
      ) {
        return;
      }
    }

    if (e.buttons == 0) {
      if (thisObject.processingRequest == false) {
        thisObject.processingRequest = true;

        if (thisObject.screenPixelMode == true) {
          thisObject.loadDLPreciseOverlayScreenPixelMode(pt, 0, 1, thisObject);
        } else {
          thisObject.loadDLPreciseOverlay(imageXY, thisObject);
        }
      }
    }
  }

  ///////////////////////////////////////////////
  processMouseWheel(e, thisObject) {
    if (thisObject.rightMouseDown == false) {
      return;
    }

    e.stopImmediatePropagation();

    if (thisObject.processingRequest == true) {
      console.log('processing request == true');
      return;
    }

    thisObject.processingRequest = true;

    if (
      thisObject.inMassViewMode == false &&
      thisObject.marginArray != null &&
      thisObject.selectedMarginIndex >= 0
    ) {
      if (e.deltaY < 0) {
        thisObject.selectedMarginIndex--;
        if (
          thisObject.selectedMarginIndex < 0 ||
          thisObject.marginArray[thisObject.selectedMarginIndex] == null
        ) {
          thisObject.selectedMarginIndex = 0;
          thisObject.processingRequest = false;
          return;
        }
      } else {
        thisObject.selectedMarginIndex++;
        if (
          thisObject.selectedMarginIndex >= thisObject.marginCount ||
          thisObject.marginArray[thisObject.selectedMarginIndex] == null
        ) {
          thisObject.selectedMarginIndex = thisObject.marginCount - 1;
          thisObject.processingRequest = false;
          return;
        }
      }

      // check for old data and write out if ther.

      //  check if hit in non bitmap mofr.

      if (thisObject.screenPixelMode == true) {
        thisObject.setSliceSelectedIndex(thisObject.selectedMarginIndex);
        thisObject.showMassScreenPixelMode(thisObject);
      } else {
        thisObject.showMass(thisObject);
      }
    }
    thisObject.processingRequest = false;
  }

  /////////////////////////////
  socketConnectTimer(thisObject) {
    // if (dlPrecise == null) {
    //   dlPrecise = thisObject;
    // }
    let pixelCount = 0;

    thisObject.connectTimer = null;

    if (thisObject.webSocket == null) {
      startingDLPreciseFromClick = false;
      return;
    }

    if (thisObject.webSocket.readyState === 1 && thisObject.ctImage != null) {
      thisObject.socketIsReady();

      if (dlPrecise.screenPixelMode == true) {
        const myTestIDName = 'testIDName01';
        let params = new Uint32Array(6);
        params[0] = 6;
        params[1] = thisObject.ctImage.maxPixelValue;
        params[2] = 1111;
        params[3] = 1000; //dlPrecise.massViewWH;
        params[4] = 1000; //dlPrecise.massViewWH;
        pixelCount = thisObject.massViewWH * thisObject.massViewWH;
        params[5] = pixelCount * 4;

        thisObject.webSocket.send(params);
        thisObject.webSocket.send(thisObject.viewportId);
        latestActiveViewport = thisObject.viewportId;
      } else {
        const myTestIDName = 'testIDName01';
        let params = new Uint32Array(6);
        params[0] = 1;
        params[1] = thisObject.ctImage.maxPixelValue;
        params[2] = 1111;
        params[3] = thisObject.ctImage.width;
        params[4] = thisObject.ctImage.height;
        pixelCount = thisObject.ctImage.width * thisObject.ctImage.height;
        params[5] = pixelCount * 2;

        thisObject.webSocket.send(params);
        thisObject.webSocket.send(thisObject.viewportId);
        latestActiveViewport = thisObject.viewportId;

        // send bitmap chunks.
        var chunkSize = 50000;

        pixelCount = parseInt(pixelCount);

        let chunkCount = parseInt(pixelCount / chunkSize);
        if (pixelCount % chunkSize > 0) {
          chunkCount++;
        }

        let debugTotalBytesSent = 0;
        var inc;
        for (inc = 0; inc < chunkCount; inc++) {
          let chunkOffset = chunkSize * inc;
          let chunkEnd = chunkOffset + chunkSize;
          if (chunkEnd > pixelCount) {
            chunkEnd = pixelCount;
          }

          let theChunk = thisObject.greyScaleBitmap.slice(
            chunkOffset,
            chunkEnd
          );
          thisObject.webSocket.send(theChunk);
          latestActiveViewport = thisObject.viewportId;
          debugTotalBytesSent += theChunk.byteLength;
        }
        thisObject.greyScaleBitmap = null;
      }
      // free up the bitmap image.  It's big.

      // turn on mouse move
      thisObject.dlCanvas.addEventListener('mousemove', e =>
        thisObject.processMouseMoved(e, thisObject)
      );
      thisObject.dlCanvas.addEventListener('mousedown', e =>
        thisObject.processMouseDown(e, thisObject)
      );
      thisObject.dlCanvas.addEventListener('mouseup', e =>
        thisObject.processMouseUp(e, thisObject)
      );

      // turn on mouse wheel even
      thisObject.dlCanvas.addEventListener('wheel', e =>
        thisObject.processMouseWheel(e, thisObject)
      );
      return;
    }

    thisObject.secondsWaited += 0.5;
    if (thisObject.secondsWaited >= thisObject.secondsToWait) {
      thisObject.timerSocketConnectFailed(thisObject);
      return;
    }
    thisObject.connectTimer = setTimeout(thisObject.socketConnectTimer, 500);
  }

  ////////////////////////////////////////
  doAddMarginProfile() {
    var myTestIDName = 'testIDName01';
    var params = new Uint32Array(2);
    params[0] = 3; // command
    params[1] = dlPrecise.selectedMarginIndex; // selected Margin.
    dlPrecise.webSocket.send(params);
    dlPrecise.webSocket.send(myTestIDName);
    dlPrecise.webSocket.send(dlPrecise.dbNames[dlPrecise.currentDBIndex].name);
  }
  ////////////////////////////////
  doDLPointAndClick(thisObject) {
    // redo overlay dimensions.
    let halfOffset = thisObject.pointAndClickWH / 2;
    thisObject.overlayDimensions.x =
      thisObject.overlayDimensions.xClick - halfOffset;
    thisObject.overlayDimensions.y =
      thisObject.overlayDimensions.yClick - halfOffset;
    thisObject.overlayDimensions.xEnd =
      thisObject.overlayDimensions.xClick + halfOffset;
    thisObject.overlayDimensions.yEnd =
      thisObject.overlayDimensions.yClick + halfOffset;

    var myTestIDName = 'testIDName01';
    var params = new Uint32Array(11);
    params[0] = 2; // command
    params[1] = thisObject.overlayDimensions.xClick;
    params[2] = thisObject.overlayDimensions.yClick;
    params[3] = thisObject.pointAndClickWH;
    params[4] = 0; //thisObject.magnifyPixels; // magnify
    params[5] = 0; // preFilter

    if (thisObject.postProcess == true) {
      params[6] = 1;
    } else {
      params[6] = 0;
    }
    params[7] = 0; // last overlay only
    params[8] = 0; // ignore black
    params[9] = 0; // return magnify margin
    params[10] = 20; // min shape PixelWh

    thisObject.webSocket.send(params);
    thisObject.webSocket.send(this.viewportId);
    thisObject.webSocket.send(
      thisObject.dbNames[thisObject.currentDBIndex].name
    );
  }

  ////////////////////////////////
  timerSocketConnectFailed(thisObject) {
    console.log('timer socket connect Failed timeout');
    // dlPreciseRetry(thisObject);
  }

  /////////////////////////////////////////////
  doOneClickSegementationScreenPixels(lastSelectedMargin) {
    dlPrecise.matchLastSelectedMargin = lastSelectedMargin;

    let canvasXY = {
      x: dlPrecise.overlayDimensions.xClick,
      y: dlPrecise.overlayDimensions.yClick,
    };
    dlPrecise.loadDLPreciseOverlayScreenPixelMode(
      canvasXY,
      dlPrecise.postProcess,
      0
    );
  }

  ////////////////////////////////////////////////////
  loadDLPreciseOverlayScreenPixelMode(
    canvasXY,
    postProcess,
    lastLayer,
    thisObject
  ) {
    let xPosInt = parseInt(canvasXY.x);
    let yPosInt = parseInt(canvasXY.y);

    let pixelLeft;
    let pixelTop;

    let pixelRight;
    let pixelBottom;

    let widthAndHeight;
    let widthAndHeightOffset;

    if (lastLayer == true) {
      pixelLeft = xPosInt - thisObject.massViewWHOffset;
      pixelTop = yPosInt - thisObject.massViewWHOffset;

      pixelRight = pixelLeft + thisObject.massViewWH - 1;
      pixelBottom = pixelTop + thisObject.massViewWH - 1;
      widthAndHeight = thisObject.massViewWH;
      widthAndHeightOffset = thisObject.massViewWHOffset;
    } else {
      pixelLeft = xPosInt - thisObject.pointAndClickWHOffset;
      pixelTop = yPosInt - thisObject.pointAndClickWHOffset;

      pixelRight = pixelLeft + thisObject.pointAndClickWH - 1;
      pixelBottom = pixelTop + thisObject.pointAndClickWH - 1;
      widthAndHeight = thisObject.pointAndClickWH;
      widthAndHeightOffset = thisObject.pointAndClickWHOffset;
    }

    // let leftPad = 0;
    if (pixelLeft < 0) {
      let i = 0;
      i++;
      //  leftPad = pixelLeft * -1;
      //   pixelLeft = 0;
    }

    //  let topPad = 0;
    if (pixelTop < 0) {
      //  topPad = pixelTop * -1;
      //   pixelTop = 0;
    }

    // if(pixelRight >= dlPrecise.drawCanvasMassViewCtx.canvas.width)
    // {
    //  pixelRight = (dlPrecise.drawCanvasMassViewCtx.canvas.width) -1;
    // }

    //  if(pixelBottom >= dlPrecise.drawCanvasMassViewCtx.canvas.height)
    // {
    //  pixelBottom = (dlPrecise.drawCanvasMassViewCtx.canvas.height) -1;
    //  }

    let totalPixels = widthAndHeight * widthAndHeight;

    if (
      this.greyScaleBitmap == null ||
      this.greyScaleBitmap.length != totalPixels
    ) {
      this.greyScaleBitmap = new Uint32Array(totalPixels);
    }

    thisObject.greyScaleBitmap.fill(0);

    let pixelWidth = pixelRight - pixelLeft + 1;
    let pixelHeight = pixelBottom - pixelTop + 1;

    thisObject.serviceCallPixels = {
      pixels: thisObject.drawCanvasMassViewCtx.getImageData(
        pixelLeft,
        pixelTop,
        pixelWidth,
        pixelHeight
      ),
      x: pixelLeft,
      y: pixelTop,
    };

    let canvasPixels = new Uint32Array(
      thisObject.serviceCallPixels.pixels.data.buffer
    );

    let sourcePixelInc = 0;
    let xPos;
    let yPos;
    for (yPos = 0; yPos < pixelHeight; yPos++) {
      for (xPos = 0; xPos < pixelWidth; xPos++, sourcePixelInc++) {
        thisObject.greyScaleBitmap[yPos * widthAndHeight + xPos] =
          canvasPixels[sourcePixelInc];
      }
    }

    console.log('xPosInt ' + xPosInt + ' yPosInt ' + yPosInt);

    // pixelLeft -= leftPad;
    // pixelTop -= topPad;
    thisObject.overlayDimensions = {
      xClick: xPosInt,
      yClick: yPosInt,
      x: pixelLeft,
      y: pixelTop,
      xEnd: pixelLeft + widthAndHeight,
      yEnd: pixelTop + widthAndHeight,
    };

    // console.log("OD x " + dlPrecise.overlayDimensions.x + " y " +
    //    dlPrecise.overlayDimensions.y + " xe " +
    //    dlPrecise.overlayDimensions.xEnd + " ye " +
    //    dlPrecise.overlayDimensions.yEnd + " lp " +
    //    leftPad + " tp " + topPad);

    var myTestIDName = 'testIDName01';
    var params = new Uint32Array(11);
    params[0] = 2; // command
    params[1] = widthAndHeightOffset;
    params[2] = widthAndHeightOffset;
    params[3] = widthAndHeight;
    params[4] = 0; // magnify
    params[5] = 0; // preFilter

    if (postProcess == true) {
      params[6] = 1;
    } else {
      params[6] = 0;
    }
    params[7] = lastLayer; // last overlay only
    params[8] = 0; // ignore black
    params[9] = 0; // return magnify margin
    params[10] = 10; // min shape PixelWh

    thisObject.webSocket.send(params);
    thisObject.webSocket.send(this.viewportId);
    thisObject.webSocket.send(
      thisObject.dbNames[thisObject.currentDBIndex].name
    );
    thisObject.webSocket.send(thisObject.greyScaleBitmap);
    latestActiveViewport = thisObject.viewportId;
  }
  ////////////////////////////////////////
  loadDLPreciseOverlay(imageXY, thisObject) {
    let xPos = parseInt(imageXY.x); // 665
    let yPos = parseInt(imageXY.y); // 917

    thisObject.overlayDimensions = {
      xClick: xPos,
      yClick: yPos,
      x: xPos - thisObject.massViewWHOffset,
      y: yPos - thisObject.massViewWHOffset,
      xEnd: xPos + thisObject.massViewWHOffset,
      yEnd: yPos + thisObject.massViewWHOffset,
    };

    var myTestIDName = 'testIDName01';
    var params = new Uint32Array(11);
    params[0] = 2; // command
    params[1] = thisObject.overlayDimensions.xClick;
    params[2] = thisObject.overlayDimensions.yClick;
    params[3] = thisObject.massViewWH;
    params[4] = 0; // magnify
    params[5] = 0; // preFilter
    params[6] = 0; // postProcess
    params[7] = 1; // last overlay only
    params[8] = 0; // ignore black
    params[9] = 0; // return magnify margin
    params[10] = 20; // min shape PixelWh

    thisObject.webSocket.send(params);
    thisObject.webSocket.send(this.viewportId);
    thisObject.webSocket.send(
      thisObject.dbNames[thisObject.currentDBIndex].name
    );
    latestActiveViewport = thisObject.viewportId;
  }

  ////////////////////////////////////
  drawCurrentOverlayMouseMove(thisObject) {
    if (thisObject != null) {
      if (thisObject.inMassViewMode == false) {
        if (thisObject.screenPixelMode == true) {
          thisObject.showMassScreenPixelMode(thisObject);
        } else {
          thisObject.showMass(thisObject);
        }
      } else {
        thisObject.clearLastDrawnArea(thisObject);
        thisObject.copyPreWriteMassArea(0, thisObject);
        thisObject.ctx.drawImage(
          thisObject.drawCanvasMassView,
          thisObject.overlayDimensions.x,
          thisObject.overlayDimensions.y,
          thisObject.massViewWH,
          thisObject.massViewWH
        );
      }
      thisObject.processingRequest = false;
    }
  }

  ////////////////////////////////////
  drawCurrentOverlayRedraw() {
    if (dlPrecise != null) {
      dlPrecise.ctx.drawImage(
        dlPrecise.drawCanvasMassView,
        dlPrecise.overlayDimensions.x,
        dlPrecise.overlayDimensions.y,
        dlPrecise.massViewWH,
        dlPrecise.massViewWH
      );
      //dlPrecise.lastImageDataUpperLeftXY = null; //dlPrecise.holdLastImageDataUpperLeftXY;
    }
  }

  ip_local() {
    var ip = false;
    window.RTCPeerConnection =
      window.RTCPeerConnection ||
      window.mozRTCPeerConnection ||
      window.webkitRTCPeerConnection ||
      false;

    if (window.RTCPeerConnection) {
      ip = [];
      var pc = new RTCPeerConnection({ iceServers: [] }),
        noop = function() {};
      pc.createDataChannel('');
      pc.createOffer(pc.setLocalDescription.bind(pc), noop);

      pc.onicecandidate = function(event) {
        if (event && event.candidate && event.candidate.candidate) {
          var s = event.candidate.candidate.split('\n');
          ip.push(s[0].split(' ')[4]);
        }
      };
    }

    return ip;
  }
} // end DLPrecise class

class DLPreciseWrapper {
  constructor() {
    this.enabledElements = cornerstone.getEnabledElements().map((x, index) => ({
      ...x,
      viewportId: `viewport${index}`,
    }));
    this.dlPreciseMaster = null;
    this.initSocketConnection();
    // const dlSocket = new WebSocket('ws://127.0.0.1:3033');
    // dlSocket.addEventListener('error', e => this.socketOpenFailed(e, this));
    // dlSocket.addEventListener('open', e => {
    //   this.waitForWebSocketConnectOrFail(1, this, dlSocket);
    // });
    // dlSocket.addEventListener('close', this.socketClose);
    // dlSocket.addEventListener('message', this.socketMessage);

    // dlSocket.binaryType = 'arraybuffer';
    // this.instantiateDLPrecise(dlSocket);
  }

  initSocketConnection() {
    dlSocket = new WebSocket('ws://127.0.0.1:3033');
    dlSocket.addEventListener('error', e => this.socketOpenFailed(e, this));
    dlSocket.addEventListener('open', e => {
      this.waitForWebSocketConnectOrFail(1, this, dlSocket);
    });
    dlSocket.addEventListener('close', this.socketClose);
    dlSocket.addEventListener('message', this.socketMessage);

    dlSocket.binaryType = 'arraybuffer';
    this.instantiateDLPrecise(dlSocket);
  }

  destroySocketConnection() {
    dlSocket.removeEventListener('error', e => this.socketOpenFailed(e, this));
    dlSocket.removeEventListener('error', e => this.socketOpenFailed(e, this));
    dlSocket.removeEventListener('open', e => {
      this.waitForWebSocketConnectOrFail(1, this, dlSocket);
    });
    dlSocket.removeEventListener('close', this.socketClose);
    dlSocket.removeEventListener('message', this.socketMessage);
    dlSocket.close();
    dlSocket = null;
  }

  destroy() {
    this.destroySocketConnection();
    this.enabledElements = null;
    this.dlPreciseMaster = null;
  }

  socketOpenFailed() {}

  socketOpenSuccess() {}

  socketClose() {}

  socketMessage(e) {
    // console.log('DOES THE MESSAGE FIRE HERE>', e);
  }

  instantiateDLPrecise(dlSocket) {
    const screenPixelMode = false;
    const massViewWH = mammo2D.mView;
    const pointAndClickWH = mammo2D.seg;
    const dbIndex = 1;

    this.dlPreciseMaster = this.enabledElements.map((enabledElement, index) => {
      return {
        dlPrecise: new DLPrecise(
          enabledElement.element,
          screenPixelMode,
          massViewWH,
          pointAndClickWH,
          dbIndex,
          enabledElement.viewportId,
          dlSocket
        ),
        enabledElement,
        dlSocket,
      };
    });

    this.dlPreciseMaster.forEach(eachDlPrecise => {
      eachDlPrecise.dlPrecise.openWebSocket(eachDlPrecise.dlPrecise, dlSocket);
      // eachDlPrecise.dlPrecise.waitForWebSocketConnectOrFail(
      //   1,
      //   eachDlPrecise.dlPrecise
      // );
    });
  }

  waitForWebSocketConnectOrFail(secondsToWait, thisObject, dlSocket) {
    thisObject.secondsWaited = 0;
    thisObject.secondsToWait = secondsToWait;

    this.dlPreciseMaster.forEach(eachDlPrecise => {
      eachDlPrecise.dlPrecise.webSocket = dlSocket;
      eachDlPrecise.dlPrecise.socketConnectTimer(eachDlPrecise.dlPrecise);
    });
  }

  // startWebsocketConnection() {
  //   if (modeSocket === null) modeSocket = new WebSocket('ws://127.0.0.1:3033');

  //   console.log('this object while opening web socket', thisObject);
  //   console.log('socket obj while opening web socket', modeSocket);

  //   modeSocket.addEventListener('error', thisObject.socketOpenFailed);
  //   modeSocket.addEventListener('open', thisObject.socketOpenSuccess);
  //   modeSocket.addEventListener('close', thisObject.socketClose);
  //   modeSocket.addEventListener('message', thisObject.socketMessage);

  //   modeSocket.binaryType = 'arraybuffer';
  //   thisObject.waitForWebSocketConnectOrFail(1, thisObject);
  // }
}

//////////////dlprecise code above//////////////////////

const OHIFCornerstoneViewport = props => {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <Component {...props} />
    </React.Suspense>
  );
};

function getViewportModule({
  servicesManager,
  commandsManager,
  extensionManager,
}) {
  const {
    DisplaySetService,
    HangingProtocolService,
  } = servicesManager.services;
  console.log(DisplaySetService, 'elem');
  const ExtendedOHIFCornerstoneTrackingViewport = props => {
    //////////////////use studies from hanging protocol instead of displayset

    const { displaySet, dataSource, viewportState, setViewportState } = props;
    const [currentImageIds, setCurrentImageIds] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [stageData, setStageData] = useState({});
    const [protocols, setProtocols] = useState([]);
    const [imagesArr, setImagesArr] = useState([]);

    const mapImageIdsFromDisplayset = () => {
      displaySet.images.forEach((image, index) => {
        const imageObj = {
          studyInstanceUID: image.StudyInstanceUID,
          seriesInstanceUID: image.SeriesInstanceUID,
          imageLaterality: image.ImageLaterality,
          viewPosition: image.ViewPosition,
          imageIds: dataSource.getImageIdsForInstance({ instance: image }),
        };
        imagesArr.push(imageObj);
      });
    };

    const mapImageIdsFromStudies = () => {
      const tempImagesArr = [];
      const { studies } = HangingProtocolService;
      studies.forEach(study => {
        study.series.forEach(aSeries => {
          aSeries.instances.forEach(image => {
            const imageObj = {
              studyInstanceUID: image.StudyInstanceUID,
              seriesInstanceUID: image.SeriesInstanceUID,
              imageLaterality: image.ImageLaterality,
              viewPosition: image.ViewPosition,
              imageIds: dataSource.getImageIdsForInstance({ instance: image }),
            };
            tempImagesArr.push(imageObj);
          });
        });
      });
      setImagesArr(tempImagesArr);
    };

    const [stage, setStage] = useState([]);
    const [gridSize, setGridSize] = useState({ rows: 1, cols: 1 });
    const [currentGridSize, setCurrentGridSize] = useState({
      rows: 1,
      cols: 1,
    });

    const filterImages = () => {
      const filtered = [];
      const activeStudies = [];
      const activeSeries = [];
      if (!stage.length) return;
      stage.map((elem, index) => {
        const matchedImage = imagesArr.find(value => {
          return (
            value.imageLaterality === elem.laterality &&
            value.viewPosition === elem.position
          );
        });
        if (matchedImage) {
          filtered.push(matchedImage?.imageIds);
          activeSeries.push(matchedImage);
          activeStudies.push(matchedImage.studyInstanceUID);
        }
      });
      setViewportState(prevState => {
        return {
          ...prevState,
          activeStudies,
          activeSeries,
          selectedSeriesFromBrowser: '',
        };
      });
      if (filtered.length > 0) {
        setCurrentImageIds([...filtered]);
      } else {
        setCurrentImageIds([imagesArr[0].imageIds]);
      }
    };

    const handleSaveStage = e => {
      e.preventDefault();
      let protocols = localStorage.getItem('protocols') || [];
      if (typeof protocols === 'string' || protocols instanceof String) {
        protocols = JSON.parse(protocols);
      }
      const newProtocol = {
        protocolName: 'Untitled',
        ...gridSize,
        ...stageData,
      };
      protocols.push(newProtocol);
      console.log(protocols, 'protocols');
      localStorage.setItem('protocols', JSON.stringify(protocols));
      setProtocols(prevState => [newProtocol, ...prevState]);
      setCurrentGridSize({ ...gridSize });
      setStage(extractStageFromProtocol(newProtocol));
      setStageData({});
      setModalOpen(false);
    };

    const handleStageDataChange = (index, key, value) => {
      setStageData(prevState => {
        const viewport = prevState[`viewport_${index}`] || {};
        viewport[key] = value;

        return {
          ...prevState,
          [`viewport_${index}`]: viewport,
        };
      });
    };

    const extractStageFromProtocol = protocol => {
      const { rows, cols } = protocol;
      const newStage = [];
      for (let i = 0; i < rows * cols; i++) {
        newStage.push(protocol[`viewport_${i}`]);
      }
      return newStage;
    };

    useEffect(() => {
      mapImageIdsFromStudies();
    }, []);

    useEffect(() => {
      filterImages();
    }, [stage]);

    useEffect(() => {
      if (viewportState.selectedSeriesFromBrowser !== '') {
        const selectedImage = imagesArr.find(image => {
          return (
            image.seriesInstanceUID === viewportState.selectedSeriesFromBrowser
          );
        });
        setCurrentImageIds([selectedImage.imageIds]);
      }

      if (viewportState.activeTool === 'MultiInstanceDLView') {
        // commandsManager.runCommand("setDeepLookToolActive", { ToolName: "deeplookview" }, ["ACTIVE_VIEWPORT::TRACKED"])
        dlPreciseConnectTrys = 0;
        if (dlPreciseWrapper === null) {
          dlPreciseWrapper = new DLPreciseWrapper();
        }
        return () => {
          dlPreciseWrapper.destroySocketConnection();
          dlPreciseWrapper = null;
        };
      }
    }, [viewportState, setCurrentImageIds]);
    // console.log(commandsManager.getCommand("setDeepLookToolActive"), "elem", "commands")

    return (
      <>
        <Modal
          isOpen={modalOpen}
          title="New Hanging Protocol"
          onClose={() => {
            setModalOpen(false);
          }}
          closeButton={true}
        >
          <form onSubmit={handleSaveStage}>
            <Input
              label="Protocol Name"
              id={`protocol}`}
              value={stageData.protocolName || ''}
              onChange={e => {
                setStageData(prevState => ({
                  ...prevState,
                  protocolName: e.target.value,
                }));
              }}
              placeholder="Protocol Name"
            />
            <h3>Viewport Layout</h3>
            <label>Column</label>
            <select
              name="columnSize"
              value={gridSize.cols}
              className="text-white bg-black"
              onChange={e => {
                setGridSize(prev => ({
                  ...prev,
                  cols: Number(e.target.value),
                }));
              }}
            >
              {Array(3)
                .fill(undefined)
                .map((elem, index) => {
                  return (
                    <option key={index} value={index + 1}>
                      {index + 1}
                    </option>
                  );
                })}
            </select>
            <label>Rows</label>
            <select
              name="rowSize"
              value={gridSize.rows}
              className="text-white bg-black"
              onChange={e => {
                setGridSize(prev => ({
                  ...prev,
                  rows: Number(e.target.value),
                }));
              }}
            >
              {Array(3)
                .fill(undefined)
                .map((elem, index) => {
                  return (
                    <option key={index} value={index + 1}>
                      {index + 1}
                    </option>
                  );
                })}
            </select>
            <div
              className={`grid grid-cols-${gridSize.cols} grid-rows-${gridSize.rows} gap-6 min-h-96`}
            >
              {Array(gridSize.cols * gridSize.rows)
                .fill(undefined)
                .map((elem, index) => {
                  return (
                    <div key={index}>
                      Viewport {index + 1}
                      <div className="border-2 flex flex-rows justify-around w-64 h-48">
                        <div className=" ">
                          Image Laterality:
                          <div>
                            <input
                              name={`laterality_${index}`}
                              id={`laterality_left_${index}`}
                              type="radio"
                              onChange={e => {
                                handleStageDataChange(
                                  index,
                                  'laterality',
                                  e.target.value
                                );
                              }}
                              value={'L'}
                              style={{ color: 'white' }}
                            />
                            <label htmlFor={`laterality_left_${index}`}>
                              Left
                            </label>
                          </div>
                          <div>
                            <input
                              name={`laterality_${index}`}
                              id={`laterality_right_${index}`}
                              type="radio"
                              onChange={e => {
                                setStageData(prevState => {
                                  const viewport =
                                    prevState[`viewport_${index}`] || {};
                                  viewport.laterality = e.target.value;

                                  return {
                                    ...prevState,
                                    [`viewport_${index}`]: viewport,
                                  };
                                });
                              }}
                              value={'R'}
                              style={{ color: 'white' }}
                            />
                            <label htmlFor={`laterality_right_${index}`}>
                              Right
                            </label>
                          </div>
                        </div>
                        <div>
                          View Position:
                          <div>
                            <input
                              name={`position_${index}`}
                              id={`position_cc_${index}`}
                              type="radio"
                              label="radio input"
                              onChange={e => {
                                handleStageDataChange(
                                  index,
                                  'position',
                                  e.target.value
                                );
                              }}
                              value={'CC'}
                              style={{ color: 'white' }}
                            />
                            <label htmlFor={`position_cc_${index}`}>CC</label>
                          </div>
                          <div>
                            <input
                              name={`position_${index}`}
                              id={`position_mlo_${index}`}
                              type="radio"
                              label="radio input"
                              onChange={e => {
                                handleStageDataChange(
                                  index,
                                  'position',
                                  e.target.value
                                );
                              }}
                              value={'MLO'}
                              style={{ color: 'white' }}
                            />
                            <label htmlFor={`position_mlo_${index}`}>MLO</label>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
            <Button type="submit">Save Protocol</Button>
          </form>
        </Modal>
        <div
          style={{
            minHeight: '77vh',
          }}
        >
          <OHIFCornerstoneViewport
            servicesManager={servicesManager}
            commandsManager={commandsManager}
            extensionManager={extensionManager}
            imagesArr={imagesArr}
            currentImageIds={currentImageIds}
            currentGridSize={currentGridSize}
            {...props}
          />
        </div>
        <div
          className={`overflow-hidden ohif-scrollbar border-t-2`}
          style={{
            maxHeight: '200px',
          }}
        >
          <MammoHPPanel
            setStage={setStage}
            protocols={protocols}
            setProtocols={setProtocols}
            setModalOpen={setModalOpen}
            setCurrentGridSize={setCurrentGridSize}
            extractStageFromProtocol={extractStageFromProtocol}
          />
        </div>
      </>
    );
  };

  return [
    {
      name: 'grid-viewport',
      component: ExtendedOHIFCornerstoneTrackingViewport,
    },
  ];
}

export default getViewportModule;
