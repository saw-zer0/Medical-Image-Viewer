/* eslint-disable default-case */
// canvas "isPointInPath"
// object.style.cursor="crosshair"
/*global cornerstone, cornerstoneTools*/

import getContextModule from './getContextModule.js';
import getPanelModule from './getPanelModule.js';
import getViewportModule from './getViewportModule.js';
import getHangingProtocolModule from './getHangingProtocolModule.js';
import getLayoutTemplateModule from './getLayoutTemplateModule.js';
import { id } from './id.js';

var screenPixelMode = false;
const screenPixelModeBitmapWandH = 200;

let dlPrecise = null;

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
function dlPreciseRetry() {
  if (
    dlPrecise.activeDownloadDLPreciseService != null ||
    dlPrecise.connectTimer != null
  ) {
    return;
  }

  dlPreciseSleep(retryMilliSeconds);

  dlPreciseConnectTrys++;
  if (dlPreciseConnectTrys >= maxDLPreciseServiceTrys) {
    startingDLPreciseFromClick = false;
    if (dlPrecise != null) {
      dlPrecise.downloadDLPreciseService();
    }
    return;
  }

  if (clearDLPrecise() == false) {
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
    newDLPreciseArgs.dbIndex
  );
}
////////////////////////
function clearDLPrecise() {
  if (startingDLPreciseFromClick == true) {
    return false;
  }

  if (dlPrecise != null) {
    if (typeof dlPrecise.destroy == 'function') {
      dlPrecise.destroy(dlPrecise);
    }
    dlPrecise = null;
  }
  return true;
}
//////////////////////
class DLPrecise {
  constructor(element, screenPixelMode, massViewWH, pointAndClickWH, dbIndex) {
    newDLPreciseArgs = {
      element: element,
      screenPixelMode: screenPixelMode,
      massViewWH: massViewWH,
      pointAndClickWH: pointAndClickWH,
      dbIndex: dbIndex,
    };
    this.element = element;
    this.massViewWH = massViewWH;
    this.pointAndClickWH = pointAndClickWH;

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
    this.openWebSocket(this);
    dlPrecise.serviceCallPixels = null;

    if (this.screenPixelMode == true) {
      this.drawCanvasMassView = new OffscreenCanvas(
        this.dlCanvas.width,
        this.dlCanvas.height
      );
      this.drawCanvasMassViewCtx = this.drawCanvasMassView.getContext('2d');
      let pixels = dlPrecise.ctx.getImageData(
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
    this.dlPointAndClickIcons.src = 'dlPointAndClickIconsTrans.svg';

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

    this.screenDropDown[screenAllOff].src = 'screenDropDownAllOffTrans.svg';
    this.screenDropDown[screenAllOn].src = 'screenDropDownAllOnTrans.svg';
    this.screenDropDown[screenWHon].src = 'screenDropDownWHonTrans.svg';
    this.screenDropDown[screenMon].src = 'screenDropDownMonTrans.svg';
    this.screenDropDown[screenOon].src = 'screenDropDownOvonTrans.svg';
    this.screenDropDown[screenWHandMon].src = 'screenDropDownWHandMonTrans.svg';
    this.screenDropDown[screenWHandOon].src =
      'screenDropDownWHandOvonTrans.svg';
    this.screenDropDown[screenMandOon].src = 'screenDropDownMandOvonTrans.svg';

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
      'screenDropDownAllOffEditOffTrans.svg';
    this.screenDropDownEditOff[screenAllOn].src =
      'screenDropDownAllOnEditOffTrans.svg';
    this.screenDropDownEditOff[screenWHon].src =
      'screenDropDownWHonEditOffTrans.svg';
    this.screenDropDownEditOff[screenMon].src =
      'screenDropDownMonEditOffTrans.svg';
    this.screenDropDownEditOff[screenOon].src =
      'screenDropDownOvonEditOffTrans.svg';
    this.screenDropDownEditOff[screenWHandMon].src =
      'screenDropDownWHandMonEditOffTrans.svg';
    this.screenDropDownEditOff[screenWHandOon].src =
      'screenDropDownWHandOvonEditOffTrans.svg';
    this.screenDropDownEditOff[screenMandOon].src =
      'screenDropDownMandOvonEditOffTrans.svg';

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

    this.setUpDropDown[DBTrans].src = 'DBTrans.svg';
    this.setUpDropDown[DSBTrans].src = 'DSBTrans.svg';
    this.setUpDropDown[DSPBTrans].src = 'DSPBTrans.svg';
    this.setUpDropDown[DSPBKTrans].src = 'DSPBKTrans.svg';
    this.setUpDropDown[DPBTrans].src = 'DPBTrans.svg';
    this.setUpDropDown[DPBKTrans].src = 'DPBKTrans.svg';
    this.setUpDropDown[DBKTrans].src = 'DBKTrans.svg';
    this.setUpDropDown[DSBKTrans].src = 'DSBKTrans.svg';

    this.setSetupDropDownImage();

    this.dbDropDown = [new Image()];

    this.dbDropDown[dbButtons].src = 'dbButton01Trans.svg';

    element.addEventListener(
      'cornerstonenewimage',
      this.handleEventCornerStoneNewImage
    );
    element.addEventListener(
      'cornerstoneimagerendered',
      this.handleEventCornerstoneimagerendered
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
  handleEventCornerstoneimagerendered(event) {
    if (dlPrecise == null) {
      return;
    }

    console.log('cornerstone rewrote screen image rendered');
    if (dlPrecise.processingRequest == true) {
      return;
    }

    if (dlPrecise.screenPixelMode == true) {
      dlPrecise.backBufferCanvasValid = false;
      dlPrecise.setCanvasValid();
      return;
    }

    if (event.buttons != 0) {
      if (dlPrecise.inMassViewMode == false) {
        dlPrecise.drawCurrentOverlayMouseMove();
      }
      return;
    }
    dlPrecise.drawCurrentOverlayMouseMove();
  }

  ///////////////////////////////////
  handleEventCornerStoneNewImage(event) {
    console.log('cornerstone rewrote screen new I');
    if (dlPrecise == null) {
      return;
    }

    dlPrecise.currentCSImageID = event.detail.image.imageId;
  }

  //////////////////////////////////////////////
  socketOpenFailed(event) {
    if (dlPrecise.connectTimer != null) {
      clearTimeout(dlPrecise.connectTimer);
      dlPrecise.connectTimer = null;
      console.log('timer killed');
    }
    console.log('dlPrecise Socket open failed');
    dlPreciseRetry();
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
  putScreenPixelModePixelsOnScreen(overlayImageData) {
    let drawCanvasMassViewCtx = dlPrecise.drawCanvasMassViewCtx;
    let overlayDimensions = dlPrecise.overlayDimensions;
    drawCanvasMassViewCtx.putImageData(
      overlayImageData,
      overlayDimensions.x,
      overlayDimensions.y
    );

    // if there is an ealier clean area that needs to be updated add it.
    dlPrecise.drawText(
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
    if (dlPrecise.beforeScreenPixelModeArea != null) {
      combinedBitMapArea = dlPrecise.combineBitmapAreas(
        currentBitmapArea,
        dlPrecise.beforeScreenPixelModeArea
      );
    } else {
      combinedBitMapArea = currentBitmapArea;
    }

    dlPrecise.beforeScreenPixelModeArea = currentBitmapArea;

    let dirtyPixels = drawCanvasMassViewCtx.getImageData(
      combinedBitMapArea.x,
      combinedBitMapArea.y,
      combinedBitMapArea.endX - combinedBitMapArea.x + 1,
      combinedBitMapArea.endY - combinedBitMapArea.y + 1
    );

    dlPrecise.ctx.putImageData(
      dirtyPixels,
      combinedBitMapArea.x,
      combinedBitMapArea.y
    );

    if (dlPrecise.serviceCallPixels != null) {
      drawCanvasMassViewCtx.putImageData(
        dlPrecise.serviceCallPixels.pixels,
        overlayDimensions.x,
        overlayDimensions.y
      );
      dlPrecise.serviceCallPixels = null;
    }
  }
  ///////////////////////////////////////
  socketMessage(event) {
    startingDLPreciseFromClick = false;
    switch (dlPrecise.socketLoadingMode) {
      case 0: {
        let returnData = new Int8Array(event.data);
        switch (returnData[0]) {
          case 0: {
            // error message.
            let message = new Int8Array(
              event.data.slice(4, event.data.byteLength)
            );
            let enc = new TextDecoder('utf-8');
            console.log(enc.decode(message));
            dlPrecise.processingRequest = false;
            break;
          }
          case 1: {
            // image loaded success
            dlPrecise.processingRequest = false;
            break;
          }
          case 2: {
            if (dlPrecise.backBufferCanvasValid == false) {
              dlPrecise.processingRequest = false;
              return;
            }
            let clampedArray = new Uint8ClampedArray(
              event.data.slice(4, event.data.byteLength)
            );
            let overlayImageData = new ImageData(
              clampedArray,
              dlPrecise.massViewWH
            );
            if (dlPrecise.screenPixelMode == true) {
              dlPrecise.putScreenPixelModePixelsOnScreen(overlayImageData);
            } else {
              dlPrecise.drawCanvasMassViewCtx.putImageData(
                overlayImageData,
                0,
                0
              );
              // if there is an ealier clean area that needs to be updated add it.
              dlPrecise.drawText(
                dlPrecise.drawCanvasMassViewCtx,
                'D',
                dlPrecise.massViewWHOffset - 5,
                15,
                massViewCircleFont,
                white
              );

              dlPrecise.drawCurrentOverlayMouseMove();
            }

            dlPrecise.processingRequest = false;
            break;
          }
          case 3: {
            returnData = new Int32Array(event.data);
            dlPrecise.headerInts = returnData;
            dlPrecise.selectedMarginIndex = returnData[1];
            dlPrecise.marginCount = returnData[2];
            dlPrecise.overlayWidthAndHeight = returnData[3];
            dlPrecise.overlyByteCount =
              dlPrecise.overlayWidthAndHeight *
              dlPrecise.overlayWidthAndHeight *
              4;
            dlPrecise.marginArray = [];

            // load Margins
            dlPrecise.socketLoadingMode = 1;
            dlPrecise.marginIndex = 0;
            break;
          }
          case 4: {
            returnData = new Int32Array(event.data);
            if (returnData[0] == 0) {
              console.log('nothing found create message\n');
              break;
            }

            dlPrecise.searchResultsObject = dlPrecise.createSearchResultsObject();
            dlPrecise.searchResultsObject.matchCount = returnData[1];
            dlPrecise.socketLoadingMode = 2;
            break;
          }
        }
        break;
      }
      case 1: {
        let marginEntry = { defs: null, overlay: null, xyPoints: null };
        let startInt =
          marginIntHeader + marginDefIntCount * dlPrecise.marginIndex;
        marginEntry.defs = dlPrecise.headerInts.slice(
          startInt,
          startInt + marginDefIntCount
        );

        // load the overlay.
        let clampedArray = new Uint8ClampedArray(
          event.data.slice(0, dlPrecise.overlyByteCount)
        );
        marginEntry.overlayImageData = new ImageData(
          clampedArray,
          dlPrecise.pointAndClickWH
        );

        // load the XYPoints
        marginEntry.xyPoints = new Uint16Array(
          event.data.slice(dlPrecise.overlyByteCount, event.data.byteLength)
        );
        dlPrecise.marginArray.push(marginEntry);
        dlPrecise.marginIndex++;

        if (dlPrecise.marginIndex >= dlPrecise.marginCount) {
          dlPrecise.socketLoadingMode = 0;
          dlPrecise.inMassViewMode = false;
          dlPrecise.rightMouseDown = true;
          if (dlPrecise.screenPixelMode == true) {
            dlPrecise.showMassScreenPixelMode();
          } else {
            dlPrecise.showMass();
          }

          if (dlPrecise.inEditPointMode == false) {
            dlPrecise.processingRequest = false;
            dlPrecise.dlCanvas.style.cursor = 'default';
          }
        }
        break;
      }
      case 2: {
        let lesionMatch = new Object();

        let lesionMatchXML = new TextDecoder().decode(event.data);

        lesionMatch.lesionID = dlPrecise.getXML('lesionid', lesionMatchXML);
        lesionMatch.lesionBaseURL = dlPrecise.getXML(
          'lesioniddirectory',
          lesionMatchXML
        );
        lesionMatch.percentMatch = dlPrecise.getXML(
          'percentmatch',
          lesionMatchXML
        );
        lesionMatch.segmentationPercent = dlPrecise.getXML(
          'segmentationpercent',
          lesionMatchXML
        );
        lesionMatch.densityPercent = dlPrecise.getXML(
          'densitypercent',
          lesionMatchXML
        );
        lesionMatch.diagnosis = dlPrecise.getXML('diagnosis', lesionMatchXML);
        lesionMatch.type = dlPrecise.getXML('type', lesionMatchXML);
        lesionMatch.trueImageWidth = 0;

        lesionMatch.greyScaleURL = dlPrecise.createLesionIDURL(
          'greyscaleBitmap.bmp',
          lesionMatch.lesionBaseURL
        );
        lesionMatch.greyScaleMarginURL = dlPrecise.createLesionIDURL(
          'greyscaleMarginBitmap.bmp',
          lesionMatch.lesionBaseURL
        );
        lesionMatch.greyScaleOverlayURL = dlPrecise.createLesionIDURL(
          'greyscaleOverlayBitmap.bmp',
          lesionMatch.lesionBaseURL
        );
        lesionMatch.marginBitmapURL = dlPrecise.createLesionIDURL(
          'marginBitmap.bmp',
          lesionMatch.lesionBaseURL
        );
        lesionMatch.overlayBitmapURL = dlPrecise.createLesionIDURL(
          'marginBitmap.bmp',
          lesionMatch.lesionBaseURL
        );

        dlPrecise.searchResultsObject.matchObjects.push(lesionMatch);

        if (
          dlPrecise.searchResultsObject.matchObjects.length >=
          dlPrecise.searchResultsObject.matchCount
        ) {
          // remove the search object from dlprecise so can float on its own
          let searchResultsObject = dlPrecise.searchResultsObject;
          dlPrecise.searchResultsObject = null;
          dlPrecise.displaySearchResults(searchResultsObject);
          dlPrecise.socketLoadingMode = 0;
          dlPrecise.processingRequest = false;
        }
        dlPrecise.processingRequest = false;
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
      thisDlPrecise.webSocket.removeEventListener(
        'error',
        dlPrecise.socketOpenFailed
      );
      thisDlPrecise.webSocket.removeEventListener(
        'open',
        dlPrecise.socketOpenSuccess
      );
      thisDlPrecise.webSocket.removeEventListener(
        'close',
        dlPrecise.socketClose
      );
      thisDlPrecise.webSocket.removeEventListener(
        'message',
        dlPrecise.socketMessage
      );
      thisDlPrecise.webSocket.close();
      thisDlPrecise.webSocket = null;
    }

    dlPrecise.dlCanvas.removeEventListener(
      'mousedown',
      dlPrecise.processMouseDown
    );
    dlPrecise.dlCanvas.removeEventListener('mouseup', dlPrecise.processMouseup);
    dlPrecise.dlCanvas.removeEventListener(
      'mousemove',
      dlPrecise.processMouseMoved
    );
    dlPrecise.dlCanvas.removeEventListener(
      'wheel',
      dlPrecise.processMouseWheel
    );

    dlPrecise.element.removeEventListener(
      'cornerstonenewimage',
      dlPrecise.handleEventCornerStoneNewImage
    );
    dlPrecise.element.removeEventListener(
      'cornerstoneimagerendered',
      dlPrecise.handleEventCornerstoneimagerendered
    );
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
  lesionURLFailed(event) {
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
    if (event.buttons == 0) {
      console.log("don't own it");
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
    let table = event.target.searchResultsObject.table;
    table.style.left =
      (parseInt(table.style.left) + event.movementX).toString() + 'px';
    table.style.top =
      (parseInt(table.style.top) + event.movementY).toString() + 'px';
  }

  ////////////////////
  tableMouseDown(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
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
      'https://viewer.deeplookmedical.net/images/dlPreciseServiceLoader.exe';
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
  removeActiveBitmapWidthHeight() {
    if (dlPrecise.activeBitmapWidthHeightTable != null) {
      dlPrecise.removeObjectEvents(dlPrecise.activeBitmapWidthHeightTable);
      document.body.removeChild(dlPrecise.activeBitmapWidthHeightTable);
      dlPrecise.activeBitmapWidthHeightTable = null;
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
  switchWHView(event) {
    let viewCell = event.currentTarget;
    let segmentCell = document.getElementById('segmentSetHW');

    viewCell.style.backgroundColor = '#0944b3';
    viewCell.style.color = '#48cce6';

    segmentCell.style.backgroundColor = '#797979';
    segmentCell.style.color = '#e1e1e1';
    dlPrecise.activeBitmapWidthHeightTable.lastCanvasXYRad.massViewSelected = true;
  }

  /////////////////////////////////////////////
  switchWHSegment(event) {
    let segmentCell = event.currentTarget;
    let viewCell = document.getElementById('viewSetHW');

    segmentCell.style.backgroundColor = '#0944b3';
    segmentCell.style.color = '#48cce6';

    viewCell.style.backgroundColor = '#797979';
    viewCell.style.color = '#e1e1e1';
    dlPrecise.activeBitmapWidthHeightTable.lastCanvasXYRad.massViewSelected = false;

    dlPrecise.drawLastPreCirclePixels();

    let widthHightPixels = dlPrecise.theMag.screen * dlPrecise.pointAndClickWH;
    let lastCanvasXYRad =
      dlPrecise.activeBitmapWidthHeightTable.lastCanvasXYRad;

    let radius = (widthHightPixels + 1) / 2;

    lastCanvasXYRad.massViewSelected = false;
    //lastCanvasXYRad.rad = radius;
    lastCanvasXYRad.startDragX = -1;
    lastCanvasXYRad.startDragY = -1;
    lastCanvasXYRad.rad = dlPrecise.drawWHCircle(
      lastCanvasXYRad.x,
      lastCanvasXYRad.y,
      radius
    );
  }

  /////////////////////////////////////////
  buildAndDisplayTextField(parentTable) {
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
      func: dlPrecise.switchWHView,
    });
    cell.addEventListener('mouseup', dlPrecise.switchWHView);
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
      func: dlPrecise.switchWHSegment,
    });
    cell.addEventListener('mouseup', dlPrecise.switchWHSegment);
    cell.id = 'segmentSetHW';

    row.appendChild(cell);
    buttonTable.appendChild(row);

    row = document.createElement('tr');
    cell = document.createElement('td');
    cell.style.backgroundColor = '#ffffff';
    cell.style.color = '#000000';
    cell.style.width = '100px';
    cell.style.border = '1px solid #000000';
    cell.innerHTML = '' + dlPrecise.massViewWH + 'px';
    parentTable.massViewWHCell = cell;
    row.appendChild(cell);
    cell = document.createElement('td');
    cell.style.backgroundColor = '#ffffff';
    cell.style.color = '#000000';
    cell.style.border = '1px solid #000000';
    cell.style.width = '100px';
    cell.innerHTML = '' + dlPrecise.pointAndClickWH + 'px';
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
  drawLastPreCirclePixels() {
    if (dlPrecise.beforeCircleBackGroundPixels == null) {
      return;
    }
    dlPrecise.ctx.putImageData(
      dlPrecise.beforeCircleBackGroundPixels.pixels,
      dlPrecise.beforeCircleBackGroundPixels.x,
      dlPrecise.beforeCircleBackGroundPixels.y
    );

    dlPrecise.beforeCircleBackGroundPixels = null;
  }
  ///////////////////////////////////////////////////
  saveWHSize() {
    let table = dlPrecise.activeBitmapWidthHeightTable;

    let lastCanvasXYRad = table.lastCanvasXYRad;

    let screenPixelMode = dlPrecise.screenPixelMode;
    let element = dlPrecise.element;

    let massViewWH = dlPrecise.massViewWH;
    let pointAndClickWH = dlPrecise.pointAndClickWH;

    if (lastCanvasXYRad.massViewSelected == true) {
      massViewWH = parseInt(table.massViewWHCell.innerHTML);
    } else {
      pointAndClickWH = parseInt(table.pointAndClickWHCell.innerHTML);
    }

    dlPrecise.removeActiveBitmapWidthHeight();
    dlPrecise.drawLastPreCirclePixels();

    let dbIndex = dlPrecise.currentDBIndex;

    if (clearDLPrecise() == false) {
      return;
    }
    dlPreciseConnectTrys = 0;
    dlPrecise = new DLPrecise(
      element,
      screenPixelMode,
      massViewWH,
      pointAndClickWH,
      dbIndex
    );
  }

  ///////////////////////////////////////////////////
  cancelWHSize() {
    dlPrecise.removeActiveBitmapWidthHeight();
    dlPrecise.drawLastPreCirclePixels();

    if (dlPrecise.screenPixelMode == true) {
      dlPrecise.showMassScreenPixelMode();
    } else {
      dlPrecise.showMass();
    }

    dlPrecise.inMassViewMode = false;
    dlPrecise.processingRequest = false;
    dlPrecise.dlCanvas.style.cursor = 'default';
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
  buildAndDisplayBitmapWidthHeight(xPos, yPos) {
    dlPrecise.removeActiveBitmapWidthHeight();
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
    cell.appendChild(dlPrecise.buildAndDisplayTextField(table));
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
      func: dlPrecise.saveWHSize,
    });
    cell.addEventListener('mouseup', dlPrecise.saveWHSize);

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
    button.src = 'magNeg.svg';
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
    button.src = 'magPos.svg';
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
    cell.innerHTML = '<img src="leftArrowResultBox.svg">';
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
    cell.innerHTML = '<img src="rightArrowResultBox.svg">';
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

    cell.innerHTML = '<img src="hideResultBox.svg">';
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

    cell.innerHTML = '<img src="showResultBox.svg">';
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
    cell.innerHTML = '<img src="closeResultBox.svg">';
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

      this.screenDropDown[screenAllOff].src = 'screenDropDownAllOffTrans.svg';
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
  setSetupDropDownImage() {
    if (dlPrecise.postProcess == false) {
      if (dlPrecise.screenPixelMode == false) {
        if (dlPrecise.showKeys == false) {
          dlPrecise.setUpIconIndex = DBTrans;
        } else {
          dlPrecise.setUpIconIndex = DBKTrans;
        }
      } else {
        if (dlPrecise.showKeys == false) {
          dlPrecise.setUpIconIndex = DSBTrans;
        } else {
          dlPrecise.setUpIconIndex = DSBKTrans;
        }
      }
    } else {
      if (dlPrecise.screenPixelMode == false) {
        if (dlPrecise.showKeys == false) {
          dlPrecise.setUpIconIndex = DPBTrans;
        } else {
          dlPrecise.setUpIconIndex = DPBKTrans;
        }
      } else {
        if (dlPrecise.showKeys == false) {
          dlPrecise.setUpIconIndex = DSPBTrans;
        } else {
          dlPrecise.setUpIconIndex = DSPBKTrans;
        }
      }
    }
  }

  //////////////////////////////////////////////////
  setScreenDropDownImage() {
    if (dlPrecise.showMargins == true) {
      if (dlPrecise.showOverlay == true) {
        if (dlPrecise.showDiams == true) {
          dlPrecise.screenIconIndex = screenAllOn;
        } else {
          dlPrecise.screenIconIndex = screenMandOon;
        }
      } else {
        // overlays off
        if (dlPrecise.showDiams == true) {
          dlPrecise.screenIconIndex = screenWHandMon;
        } else {
          dlPrecise.screenIconIndex = screenMon;
        }
      }
    } else {
      // margins off
      if (dlPrecise.showOverlay == true) {
        if (dlPrecise.showDiams == true) {
          dlPrecise.screenIconIndex = screenWHandOon;
        } else {
          dlPrecise.screenIconIndex = screenOon;
        }
      } else {
        // margin and overlay off.
        if (dlPrecise.showDiams == true) {
          dlPrecise.screenIconIndex = screenWHon;
        } else {
          dlPrecise.screenIconIndex = screenAllOff;
        }
      }
    }
  }

  ///////////////////////////////////////
  copyPreWriteMassArea(moveYPosUp) {
    let rightBot = moveYPosUp * 2;

    let upperLeftXY;
    let lowerRightXY;

    if (dlPrecise.screenPixelMode == true) {
      // load the screen area to overwrite do can put back.
      upperLeftXY = {
        x: dlPrecise.overlayDimensions.x,
        y: dlPrecise.overlayDimensions.y - moveYPosUp,
      };
      lowerRightXY = {
        x: dlPrecise.overlayDimensions.xEnd + rightBot,
        y: dlPrecise.overlayDimensions.yEnd + rightBot,
      };
    } else {
      // load the screen area to overwrite do can put back.
      upperLeftXY = cornerstone.pixelToCanvas(dlPrecise.element, {
        x: dlPrecise.overlayDimensions.x,
        y: dlPrecise.overlayDimensions.y - moveYPosUp,
      });
      lowerRightXY = cornerstone.pixelToCanvas(dlPrecise.element, {
        x: dlPrecise.overlayDimensions.xEnd + rightBot,
        y: dlPrecise.overlayDimensions.yEnd + rightBot,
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

    if (lowerRightXY.x >= dlPrecise.dlCanvas.width) {
      lowerRightXY.x = dlPrecise.dlCanvas.width - 1;
    }

    if (lowerRightXY.y >= dlPrecise.dlCanvas.height) {
      lowerRightXY.y = dlPrecise.dlCanvas.height - 1;
    }

    let pixelWidth = lowerRightXY.x - upperLeftXY.x;
    let pixelHeight = lowerRightXY.y - upperLeftXY.y;

    if (dlPrecise.screenPixelMode == false) {
      dlPrecise.preWriteImagePixels = dlPrecise.ctx.getImageData(
        upperLeftXY.x,
        upperLeftXY.y,
        pixelWidth,
        pixelHeight
      );
    }

    dlPrecise.holdLastImageDataUpperLeftXY = upperLeftXY;
    dlPrecise.holdLastImageDataLowerRightXY = lowerRightXY;
  }

  ////////////////////////////////
  clearLastDrawnArea() {
    if (
      dlPrecise.holdLastImageDataUpperLeftXY != null &&
      dlPrecise.preWriteImagePixels != null
    ) {
      dlPrecise.ctx.putImageData(
        dlPrecise.preWriteImagePixels,
        dlPrecise.holdLastImageDataUpperLeftXY.x,
        dlPrecise.holdLastImageDataUpperLeftXY.y
      );
      dlPrecise.holdLastImageDataUpperLeftXY = null;
      dlPrecise.preWriteImagePixels = null;
    }
  }

  /////////////////////////////////////////////////////////////
  showMass() {
    dlPrecise.clearLastDrawnArea();

    dlPrecise.copyPreWriteMassArea(iconsYPosOffset + profileNameHeightOffset);

    if (dlPrecise.marginCount == 0 || dlPrecise.marginArray == null) {
      return;
    }

    let margin = dlPrecise.marginArray[dlPrecise.selectedMarginIndex];
    let ctx = dlPrecise.ctx;

    if (dlPrecise.showOverlay == true) {
      dlPrecise.drawCanvasPointAndClickCtx.putImageData(
        margin.overlayImageData,
        0,
        0
      );
      ctx.drawImage(
        dlPrecise.drawCanvasPointAndClick,
        dlPrecise.overlayDimensions.x,
        dlPrecise.overlayDimensions.y,
        dlPrecise.pointAndClickWH,
        dlPrecise.pointAndClickWH
      );
    }

    let xOffset = margin.defs[marginXOffset] + dlPrecise.overlayDimensions.x;
    let yOffset = margin.defs[marginYOffset] + dlPrecise.overlayDimensions.y;
    let iconsXOffset =
      xOffset + margin.defs[marginBoundWidth] / 2 - iconsXPosOffset;
    let iconsYOffset = yOffset - iconsYPosOffset;

    ctx.drawImage(dlPrecise.dlPointAndClickIcons, iconsXOffset, iconsYOffset);

    dlPrecise.mainIconClickArea = {
      left: iconsXOffset,
      top: iconsYOffset,
      right: iconsXOffset + mainIconsWidth,
      bottom: iconsYOffset + mainIconsHeight,
    };

    dlPrecise.drawText(
      ctx,
      dlPrecise.dbNames[dlPrecise.currentDBIndex].name + '  D',
      dlPrecise.mainIconClickArea.left,
      dlPrecise.mainIconClickArea.top - profileDrawSpace,
      profileNameFont,
      iconLightBlue
    );

    if (dlPrecise.showMargins == true) {
      let xyPoints = margin.xyPoints;
      ctx.beginPath();
      //ctx.strokeStyle = '#fefe05';

      if (dlPrecise.dlCanvas.baseURI.indexOf('238245') >= 0) {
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

    if (dlPrecise.showDiams == true) {
      dlPrecise.drawLine(
        ctx,
        margin.defs[marginLDXStart] + dlPrecise.overlayDimensions.x,
        margin.defs[marginLDYStart] + dlPrecise.overlayDimensions.y,
        margin.defs[marginLDXEnd] + dlPrecise.overlayDimensions.x,
        margin.defs[marginLDYEnd] + dlPrecise.overlayDimensions.y,
        diamLineWidth,
        lDiamColor
      );

      dlPrecise.drawLine(
        ctx,
        margin.defs[marginSDXStart] + dlPrecise.overlayDimensions.x,
        margin.defs[marginSDYStart] + dlPrecise.overlayDimensions.y,
        margin.defs[marginSDXEnd] + dlPrecise.overlayDimensions.x,
        margin.defs[marginSDYEnd] + dlPrecise.overlayDimensions.y,
        diamLineWidth,
        SDiamColor
      );

      dlPrecise.drawText(
        ctx,
        'LD: ' + margin.defs[marginLLengthPixel] + 'px',
        xOffset + margin.defs[marginBoundWidth] + 2,
        yOffset + 22,
        hwFont,
        lDiamColor
      );

      dlPrecise.drawText(
        ctx,
        'SD: ' + margin.defs[marginSLengthPixel] + 'px',
        xOffset + margin.defs[marginBoundWidth] + 2,
        yOffset + 22 * 2,
        hwFont,
        SDiamColor
      );
    }

    if (dlPrecise.showKeys == true) {
      let xPos = margin.defs[marginXOffset] + dlPrecise.overlayDimensions.x;
      let yPos =
        margin.defs[marginYOffset] +
        dlPrecise.overlayDimensions.y +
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
      dlPrecise.drawText(ctx, keys, xPos, yPos, hwFont, dColor);
    }
  }

  //////////////////////////////////////////////
  getDirtyAreaSegment() {
    if (dlPrecise.matchLastSelectedMargin != null) {
      let holdSelectedMarginIndex = dlPrecise.getClosestMatch(
        dlPrecise.matchLastSelectedMargin,
        dlPrecise.marginArray,
        dlPrecise.marginCount
      );
      if (holdSelectedMarginIndex <= -1) {
        return;
      }
      dlPrecise.selectedMarginIndex = holdSelectedMarginIndex;
    }

    let margin = dlPrecise.marginArray[dlPrecise.selectedMarginIndex];

    let xOffset = margin.defs[marginXOffset] + dlPrecise.overlayDimensions.x;
    let yOffset = margin.defs[marginYOffset] + dlPrecise.overlayDimensions.y;

    let iconsXOffset =
      xOffset + margin.defs[marginBoundWidth] / 2 - iconsXPosOffset;
    let iconsYOffset = yOffset - iconsYPosOffset;
    dlPrecise.mainIconClickArea = {
      left: iconsXOffset,
      top: iconsYOffset,
      right: iconsXOffset + mainIconsWidth,
      bottom: iconsYOffset + mainIconsHeight,
    };

    let dirtyArea = {
      x: dlPrecise.overlayDimensions.x,
      y: dlPrecise.overlayDimensions.y,
      width:
        dlPrecise.overlayDimensions.xEnd - dlPrecise.overlayDimensions.x + 1,
      height:
        dlPrecise.overlayDimensions.yEnd - dlPrecise.overlayDimensions.y + 1,
    };

    let mainIconClickArea = dlPrecise.mainIconClickArea;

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
    if (dlPrecise.showDiams == true) {
      let textOuterLeft = xOffset + margin.defs[marginBoundWidth] + 2 + 100;
      let xPos = dirtyArea.x + dirtyArea.width;

      if (textOuterLeft > xPos) {
        dirtyArea.width += textOuterLeft - xPos;
      }
    }

    const keyWidth = 450;
    const keyHeight = 25;

    if (dlPrecise.showKeys == true) {
      let xPos = mainIconClickArea.left + 2 + keyWidth;
      let yPos =
        margin.defs[marginYOffset] +
        dlPrecise.overlayDimensions.y +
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

    if (dirtyArea.x + dirtyArea.width > dlPrecise.drawCanvasMassView.width) {
      dirtyArea.width -=
        dirtyArea.x + dirtyArea.width - dlPrecise.drawCanvasMassView.width;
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
  drawScreenPixelMass() {
    let margin = dlPrecise.marginArray[dlPrecise.selectedMarginIndex];

    let ctx = dlPrecise.drawCanvasMassViewCtx;

    dlPrecise.lastSelectedMargin = margin;
    let overlayDimensions = dlPrecise.overlayDimensions;

    let xOffset = margin.defs[marginXOffset] + overlayDimensions.x;
    let yOffset = margin.defs[marginYOffset] + overlayDimensions.y;

    if (dlPrecise.showOverlay == true) {
      ctx.putImageData(
        margin.overlayImageData,
        overlayDimensions.x,
        overlayDimensions.y
      );
    }

    ctx.drawImage(
      dlPrecise.dlPointAndClickIcons,
      dlPrecise.mainIconClickArea.left,
      dlPrecise.mainIconClickArea.top
    );

    dlPrecise.drawText(
      ctx,
      dlPrecise.dbNames[dlPrecise.currentDBIndex].name + '  S',
      dlPrecise.mainIconClickArea.left,
      dlPrecise.mainIconClickArea.top - profileDrawSpace,
      profileNameFont,
      iconLightBlue
    );

    if (dlPrecise.showMargins == true) {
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

    if (dlPrecise.showDiams == true) {
      const diamLineWidth = 3;
      const lDiamColor = '#0fe40f';
      const SDiamColor = '#ff80ff';
      const hwFont = '20px Arial';

      dlPrecise.drawLine(
        ctx,
        margin.defs[marginLDXStart] + dlPrecise.overlayDimensions.x,
        margin.defs[marginLDYStart] + dlPrecise.overlayDimensions.y,
        margin.defs[marginLDXEnd] + dlPrecise.overlayDimensions.x,
        margin.defs[marginLDYEnd] + dlPrecise.overlayDimensions.y,
        diamLineWidth,
        lDiamColor
      );

      dlPrecise.drawLine(
        ctx,
        margin.defs[marginSDXStart] + dlPrecise.overlayDimensions.x,
        margin.defs[marginSDYStart] + dlPrecise.overlayDimensions.y,
        margin.defs[marginSDXEnd] + dlPrecise.overlayDimensions.x,
        margin.defs[marginSDYEnd] + dlPrecise.overlayDimensions.y,
        diamLineWidth,
        SDiamColor
      );

      dlPrecise.drawText(
        ctx,
        'LD: ' + margin.defs[marginLLengthPixel] + 'px',
        xOffset + margin.defs[marginBoundWidth] + 2,
        yOffset + 22,
        hwFont,
        lDiamColor
      );

      dlPrecise.drawText(
        ctx,
        'SD: ' + margin.defs[marginSLengthPixel] + 'px',
        xOffset + margin.defs[marginBoundWidth] + 2,
        yOffset + 22 * 2,
        hwFont,
        SDiamColor
      );
      dlPrecise.overlayDimensions.xEnd =
        xOffset + margin.defs[marginBoundWidth] + 2;
    }

    if (dlPrecise.showKeys == true) {
      let xPos = dlPrecise.mainIconClickArea.left + 2;
      let yPos =
        margin.defs[marginYOffset] +
        dlPrecise.overlayDimensions.y +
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
      dlPrecise.drawText(ctx, keys, xPos, yPos, hwFont, dColor);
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
  showMassScreenPixelMode() {
    let newDirtyArea = dlPrecise.getDirtyAreaSegment();

    let oldAndNewDirtyArea = dlPrecise.combineDirtyAreas(
      dlPrecise.dirtyArea,
      newDirtyArea
    );
    dlPrecise.dirtyArea = null;

    let greyScalePixelPreModified = {
      pixels: dlPrecise.drawCanvasMassViewCtx.getImageData(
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

    dlPrecise.drawScreenPixelMass();

    let screenPixels = dlPrecise.drawCanvasMassViewCtx.getImageData(
      oldAndNewDirtyArea.x,
      oldAndNewDirtyArea.y,
      oldAndNewDirtyArea.width,
      oldAndNewDirtyArea.height
    );

    dlPrecise.ctx.putImageData(
      screenPixels,
      oldAndNewDirtyArea.x,
      oldAndNewDirtyArea.y
    );

    // clear back buffer
    dlPrecise.drawCanvasMassViewCtx.putImageData(
      greyScalePixelPreModified.pixels,
      greyScalePixelPreModified.x,
      greyScalePixelPreModified.y
    );

    dlPrecise.dirtyArea = newDirtyArea;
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
  openWebSocket(thisObject) {
    thisObject.webSocket = new WebSocket('ws://127.0.0.1:3033');

    thisObject.webSocket.addEventListener('error', thisObject.socketOpenFailed);
    thisObject.webSocket.addEventListener('open', thisObject.socketOpenSuccess);
    thisObject.webSocket.addEventListener('close', thisObject.socketClose);
    thisObject.webSocket.addEventListener('message', thisObject.socketMessage);

    thisObject.webSocket.binaryType = 'arraybuffer';
    thisObject.waitForWebSocketConnectOrFail(1, thisObject);
  }

  ///////////////////////////////////////
  waitForWebSocketConnectOrFail(secondsToWait, thisObject) {
    thisObject.secondsWaited = 0;
    thisObject.secondsToWait = secondsToWait;
    thisObject.socketConnectTimer();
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
  checkInAreaAndProcess(imageXY) {
    let mainIconClickArea = dlPrecise.mainIconClickArea;
    if (
      imageXY.x >= mainIconClickArea.left &&
      imageXY.x < mainIconClickArea.right &&
      imageXY.y >= mainIconClickArea.top &&
      imageXY.y < mainIconClickArea.bottom &&
      dlPrecise.dropDownMenuShowing == noDropdownMenu
    ) {
      let buttonIndex = dlPrecise.getButtonIndexHorizontal(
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
          dlPrecise.dropDownMenuClickArea = {
            left: mainIconClickArea.left,
            right: mainIconClickArea.left + screenIconsWidth,
            top: mainIconClickArea.top + dropDownMenuYOffset,
            bottom:
              mainIconClickArea.top +
              dropDownMenuYOffset +
              screenIconsHeightFour,
          };

          areaRect = dlPrecise.dropDownMenuClickArea;

          if (dlPrecise.screenPixelMode == false) {
            // grab raw pixel before overwrithe.
            leftTopRawXY = cornerstone.pixelToCanvas(dlPrecise.element, {
              x: areaRect.left,
              y: areaRect.top,
            });
            rightBotRawXY = cornerstone.pixelToCanvas(dlPrecise.element, {
              x: areaRect.right,
              y: areaRect.bottom,
            });
          } else {
            leftTopRawXY = { x: areaRect.left, y: areaRect.top };
            rightBotRawXY = { x: areaRect.right, y: areaRect.bottom };
          }

          rawWidth = rightBotRawXY.x - leftTopRawXY.x + 3; // 3 rounding error
          rawHeight = rightBotRawXY.y - leftTopRawXY.y + 3;

          dlPrecise.preDropDownPixels = {
            pixels: dlPrecise.ctx.getImageData(
              leftTopRawXY.x,
              leftTopRawXY.y,
              rawWidth,
              rawHeight
            ),
            x: leftTopRawXY.x,
            y: leftTopRawXY.y,
          };

          if (dlPrecise.inEditPointMode == false) {
            if (dlPrecise.screenPixelMode == true) {
              let image =
                dlPrecise.screenDropDownEditOff[dlPrecise.screenIconIndex];
              dlPrecise.drawPngOnCanvasPixels(
                image,
                areaRect.left,
                areaRect.top,
                image.width,
                image.height
              );
            } else {
              dlPrecise.ctx.drawImage(
                dlPrecise.screenDropDownEditOff[dlPrecise.screenIconIndex],
                areaRect.left,
                areaRect.top
              );
            }
          } else {
            if (dlPrecise.screenPixelMode == true) {
              let image = dlPrecise.screenDropDown[dlPrecise.screenIconIndex];
              dlPrecise.drawPngOnCanvasPixels(
                image,
                areaRect.left,
                areaRect.top,
                image.width,
                image.height
              );
            } else {
              dlPrecise.ctx.drawImage(
                dlPrecise.screenDropDown[dlPrecise.screenIconIndex],
                areaRect.left,
                areaRect.top
              );
            }
          }
          dlPrecise.dropDownMenuShowing = screenDropdownMenu;

          break;
        }
        case 1: {
          dlPrecise.dropDownMenuClickArea = {
            left: mainIconClickArea.left + setupIconsXOffset,
            right:
              mainIconClickArea.left + setupIconsXOffset + mainIconButtonWidth,
            top: mainIconClickArea.top + dropDownMenuYOffset,
            bottom:
              mainIconClickArea.top +
              dropDownMenuYOffset +
              screenIconsHeightFive,
          };

          areaRect = dlPrecise.dropDownMenuClickArea;

          // grab raw pixel before overwrithe.
          if (dlPrecise.screenPixelMode == false) {
            // grab raw pixel before overwrithe.
            leftTopRawXY = cornerstone.pixelToCanvas(dlPrecise.element, {
              x: areaRect.left,
              y: areaRect.top,
            });
            rightBotRawXY = cornerstone.pixelToCanvas(dlPrecise.element, {
              x: areaRect.right,
              y: areaRect.bottom,
            });
          } else {
            leftTopRawXY = { x: areaRect.left, y: areaRect.top };
            rightBotRawXY = { x: areaRect.right, y: areaRect.bottom };
          }

          rawWidth = rightBotRawXY.x - leftTopRawXY.x + 3; // 3 rounding error
          rawHeight = rightBotRawXY.y - leftTopRawXY.y + 3;

          dlPrecise.preDropDownPixels = {
            pixels: dlPrecise.ctx.getImageData(
              leftTopRawXY.x,
              leftTopRawXY.y,
              rawWidth,
              rawHeight
            ),
            x: leftTopRawXY.x,
            y: leftTopRawXY.y,
          };

          if (dlPrecise.screenPixelMode == true) {
            let image = dlPrecise.setUpDropDown[dlPrecise.setUpIconIndex];
            dlPrecise.drawPngOnCanvasPixels(
              image,
              areaRect.left,
              areaRect.top,
              image.width,
              image.height
            );
          } else {
            dlPrecise.ctx.drawImage(
              dlPrecise.setUpDropDown[dlPrecise.setUpIconIndex],
              areaRect.left,
              areaRect.top
            );
          }
          dlPrecise.dropDownMenuShowing = setupDropdownMenu;
          break;
        }
        case 2: {
          dlPrecise.dropDownMenuClickArea = {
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

          areaRect = dlPrecise.dropDownMenuClickArea;

          // grab raw pixel before overwrithe.
          if (dlPrecise.screenPixelMode == false) {
            // grab raw pixel before overwrithe.
            leftTopRawXY = cornerstone.pixelToCanvas(dlPrecise.element, {
              x: areaRect.left,
              y: areaRect.top,
            });
            rightBotRawXY = cornerstone.pixelToCanvas(dlPrecise.element, {
              x: areaRect.right,
              y: areaRect.bottom,
            });
          } else {
            leftTopRawXY = { x: areaRect.left, y: areaRect.top };
            rightBotRawXY = { x: areaRect.right, y: areaRect.bottom };
          }

          rawWidth = rightBotRawXY.x - leftTopRawXY.x + 3; // 3 rounding error
          rawHeight = rightBotRawXY.y - leftTopRawXY.y + 3;

          dlPrecise.preDropDownPixels = {
            pixels: dlPrecise.ctx.getImageData(
              leftTopRawXY.x,
              leftTopRawXY.y,
              rawWidth,
              rawHeight
            ),
            x: leftTopRawXY.x,
            y: leftTopRawXY.y,
          };

          if (dlPrecise.screenPixelMode == true) {
            let image = dlPrecise.dbDropDown[dbButtons];
            dlPrecise.drawPngOnCanvasPixels(
              image,
              areaRect.left,
              areaRect.top,
              image.width,
              image.height
            );
          } else {
            dlPrecise.ctx.drawImage(
              dlPrecise.dbDropDown[dbButtons],
              areaRect.left,
              areaRect.top
            );
          }
          dlPrecise.dropDownMenuShowing = dbDropdownMenu;
          break;
        }
      }
    } else {
      // if dropdown drawn, clear it.
      if (dlPrecise.dropDownMenuShowing != noDropdownMenu) {
        let dropDownMenuClickArea = dlPrecise.dropDownMenuClickArea;
        if (
          imageXY.x < dropDownMenuClickArea.left ||
          imageXY.x > dropDownMenuClickArea.right ||
          imageXY.y < dropDownMenuClickArea.top - dropDownMenuYOffset ||
          imageXY.y > dropDownMenuClickArea.bottom
        ) {
          dlPrecise.dropDownMenuShowing = noDropdownMenu;
          dlPrecise.ctx.putImageData(
            dlPrecise.preDropDownPixels.pixels,
            dlPrecise.preDropDownPixels.x,
            dlPrecise.preDropDownPixels.y
          );
          dlPrecise.preDropDownPixels = null;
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
  editImagePoint() {
    if (dlPrecise.inEditPointMode == false) {
      dlPrecise.dlCanvas.style.cursor = "url('cursor.cur'),default";
      dlPrecise.inEditPointMode = true;
    } else {
      dlPrecise.inEditPointMode = false;
      dlPrecise.dlCanvas.style.cursor = 'default';
    }
  }

  /////////////////////////////////
  drawWHCircle(xPos, yPos, radius) {
    let widthHeight = radius * 2 + 1; // 1 for pixel rounding

    // widthHeight++;//  needs to be one more pixel circle has odd center point.
    let xRect = xPos - radius;
    let yRect = yPos - radius;
    let circleDrawCanvasMassView = new OffscreenCanvas(
      widthHeight,
      widthHeight
    );
    let ctx = circleDrawCanvasMassView.getContext('2d');

    dlPrecise.beforeCircleBackGroundPixels = {
      pixels: dlPrecise.ctx.getImageData(
        xRect,
        yRect,
        widthHeight,
        widthHeight
      ),
      x: xRect,
      y: yRect,
    };

    ctx.putImageData(dlPrecise.beforeCircleBackGroundPixels.pixels, 0, 0);

    ctx.beginPath();
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.arc(radius, radius, radius, 0, 2 * Math.PI);
    ctx.fill();

    let transCirclepixels = ctx.getImageData(0, 0, widthHeight, widthHeight);
    dlPrecise.ctx.putImageData(transCirclepixels, xRect, yRect);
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
  processButtonClick(event) {
    let pt = { x: event.offsetX, y: event.offsetY };

    let imageXY;

    if (dlPrecise.screenPixelMode == true) {
      imageXY = pt;
    } else {
      imageXY = cornerstone.canvasToPixel(dlPrecise.element, pt);
    }

    let buttonIndex = dlPrecise.getButtonIndexVertical(
      dlPrecise.dropDownMenuClickArea,
      imageXY,
      screenIconButtonHeight
    );

    if (buttonIndex < 0) {
      // if here clear screen over stuff.
      if (dlPrecise.screenPixelMode == true) {
        dlPrecise.clearSegmentScreenPixelDisplay();
      } else {
        dlPrecise.clearLastDrawnArea();
      }

      if (dlPrecise.marginArray != null) {
        dlPrecise.marginArray.splice(0, dlPrecise.marginCount);
        dlPrecise.selectedMarginIndex = -1;
        dlPrecise.marginCount = 0;
        //dlPrecise.lastImageDataUpperLeftXY = null;
        dlPrecise.dlCanvas.style.cursor = 'none';
      }
      dlPrecise.processingRequest = false;
      dlPrecise.inMassViewMode = true;
      return;
    }

    switch (dlPrecise.dropDownMenuShowing) {
      case screenDropdownMenu: {
        // Choose screen dropdown Menuw
        switch (buttonIndex) {
          case 0: {
            if (dlPrecise.showDiams == true) {
              dlPrecise.showDiams = false;
            } else {
              dlPrecise.showDiams = true;
            }
            break;
          }
          case 1: {
            if (dlPrecise.showMargins == true) {
              dlPrecise.showMargins = false;
            } else {
              dlPrecise.showMargins = true;
            }
            break;
          }
          case 2: {
            if (dlPrecise.showOverlay == true) {
              dlPrecise.showOverlay = false;
            } else {
              dlPrecise.showOverlay = true;
            }
            break;
          }
          case 3: {
            dlPrecise.showOverlay = false;
            dlPrecise.editImagePoint();
            break;
          }
        }

        if (dlPrecise.screenPixelMode == true) {
          dlPrecise.ctx.putImageData(
            dlPrecise.preDropDownPixels.pixels,
            dlPrecise.preDropDownPixels.x,
            dlPrecise.preDropDownPixels.y
          );
          dlPrecise.preDropDownPixels = null;
          dlPrecise.dropDownMenuShowing = noDropdownMenu;
          dlPrecise.setScreenDropDownImage();
          dlPrecise.showMassScreenPixelMode();
        } else {
          dlPrecise.dropDownMenuShowing = noDropdownMenu;
          dlPrecise.setScreenDropDownImage();
          dlPrecise.showMass();
        }

        if (buttonIndex != 3) {
          dlPrecise.processingRequest = false;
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
              x: dlPrecise.dropDownMenuClickArea.right,
              y: dlPrecise.dropDownMenuClickArea.top,
            };

            dlPrecise.ctx.putImageData(
              dlPrecise.preDropDownPixels.pixels,
              dlPrecise.preDropDownPixels.x,
              dlPrecise.preDropDownPixels.y
            );
            dlPrecise.preDropDownPixels = null;
            dlPrecise.dropDownMenuShowing = noDropdownMenu;

            if (dlPrecise.screenPixelMode == true) {
              canvasXY = imageXY;
            } else {
              canvasXY = cornerstone.pixelToCanvas(dlPrecise.element, imageXY);
            }

            let bodyRect = document.body.getBoundingClientRect();
            let viewPRect = dlPrecise.dlCanvas.getBoundingClientRect();

            let leftOffset = viewPRect.left - bodyRect.left;
            let topOffset = viewPRect.top - bodyRect.top;

            dlPrecise.buildAndDisplayLesionDBSelect(
              dlPrecise.dbNames,
              canvasXY.x + leftOffset,
              canvasXY.y + topOffset,
              null
            );

            return;
            break;
          }
          case 1: {
            if (dlPrecise == null) {
              return;
            }

            let element = dlPrecise.element;
            let screenPixelMode = dlPrecise.screenPixelMode;

            // if here clear screen over stuff.
            if (dlPrecise.screenPixelMode == true) {
              if (dlPrecise.preDropDownPixels != null) {
                dlPrecise.ctx.putImageData(
                  dlPrecise.preDropDownPixels.pixels,
                  dlPrecise.preDropDownPixels.x,
                  dlPrecise.preDropDownPixels.y
                );
                dlPrecise.preDropDownPixels = null;
                dlPrecise.clearSegmentScreenPixelDisplay();
              }
            } else {
              // if here clear screen over stuff.
              dlPrecise.clearLastDrawnArea();
            }

            let dbObject = dlPrecise.dbNames[dlPrecise.currentDBIndex];

            let massViewWH = dbObject.mView;
            let segWH = dbObject.seg;

            if (screenPixelMode == true) {
              screenPixelMode = false;
            } else {
              screenPixelMode = true;
            }

            let dbIndex = dlPrecise.currentDBIndex;

            if (clearDLPrecise() == false) {
              return;
            }

            dlPreciseConnectTrys = 0;
            dlPrecise = new DLPrecise(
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
            if (dlPrecise.postProcess == false) {
              dlPrecise.postProcess = true;
            } else {
              dlPrecise.postProcess = false;
            }

            if (dlPrecise.screenPixelMode == true) {
              dlPrecise.ctx.putImageData(
                dlPrecise.preDropDownPixels.pixels,
                dlPrecise.preDropDownPixels.x,
                dlPrecise.preDropDownPixels.y
              );
              dlPrecise.preDropDownPixels = null;
              dlPrecise.dropDownMenuShowing = noDropdownMenu;
              dlPrecise.setSetupDropDownImage();
              dlPrecise.processingRequest = false;
              return;
            }
            break;
          }
          case 3: {
            if (
              dlPrecise.marginArray == null ||
              dlPrecise.marginArray.length <= 0
            ) {
              return;
            }

            let margin = dlPrecise.marginArray[dlPrecise.selectedMarginIndex];

            let circleCenter = {
              x:
                margin.defs[marginXOffset] +
                margin.defs[marginBoundWidth] / 2 +
                dlPrecise.overlayDimensions.x,
              y:
                margin.defs[marginYOffset] +
                margin.defs[marginBoundHeight] / 2 +
                dlPrecise.overlayDimensions.y,
            };

            let bodyRect = document.body.getBoundingClientRect();
            let viewPRect = dlPrecise.dlCanvas.getBoundingClientRect();

            let leftOffset = viewPRect.left - bodyRect.left;
            let topOffset = viewPRect.top - bodyRect.top;

            // if here clear screen over stuff.

            let widthHightPixels;
            if (dlPrecise.screenPixelMode == true) {
              dlPrecise.clearSegmentScreenPixelDisplay();
              canvasXY = circleCenter;
              widthHightPixels = dlPrecise.massViewWH;
            } else {
              canvasXY = cornerstone.pixelToCanvas(
                dlPrecise.element,
                circleCenter
              );
              dlPrecise.clearLastDrawnArea();
              dlPrecise.getMagnification(dlPrecise.theMag);
              widthHightPixels = dlPrecise.theMag.screen * dlPrecise.massViewWH;
            }

            dlPrecise.inMassViewMode = true;
            dlPrecise.dlCanvas.style.cursor = 'default';

            let halfScreenWH = widthHightPixels / 2;

            dlPrecise.activeBitmapWidthHeightTable = dlPrecise.buildAndDisplayBitmapWidthHeight(
              canvasXY.x + leftOffset + halfScreenWH + 10,
              canvasXY.y + topOffset - halfScreenWH,
              null
            );
            let radius = dlPrecise.drawWHCircle(
              canvasXY.x,
              canvasXY.y,
              (widthHightPixels + 1) / 2
            );

            dlPrecise.activeBitmapWidthHeightTable.lastCanvasXYRad = {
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
            if (dlPrecise.showKeys == true) {
              dlPrecise.showKeys = false;
            } else {
              dlPrecise.showKeys = true;
            }
            break;
          }
        }

        dlPrecise.dropDownMenuShowing = noDropdownMenu;
        dlPrecise.setSetupDropDownImage();
        if (dlPrecise.screenPixelMode == true) {
          dlPrecise.ctx.putImageData(
            dlPrecise.preDropDownPixels.pixels,
            dlPrecise.preDropDownPixels.x,
            dlPrecise.preDropDownPixels.y
          );
          dlPrecise.preDropDownPixels = null;
          dlPrecise.dropDownMenuShowing = noDropdownMenu;
          dlPrecise.setScreenDropDownImage();
          dlPrecise.showMassScreenPixelMode();
        } else {
          dlPrecise.showMass();
        }
        dlPrecise.processingRequest = false;
        break;
      }
      case dbDropdownMenu: {
        switch (buttonIndex) {
          case 0: {
            console.log('base URI ' + dlPrecise.dlCanvas.baseURI);

            dlPrecise.lesionSearchDLPreciseLDB3();

            dlPrecise.ctx.putImageData(
              dlPrecise.preDropDownPixels.pixels,
              dlPrecise.preDropDownPixels.x,
              dlPrecise.preDropDownPixels.y
            );
            dlPrecise.preDropDownPixels = null;
            dlPrecise.dropDownMenuShowing = noDropdownMenu;
            if (dlPrecise.screenPixelMode == true) {
              //    dlPrecise.showMassScreenPixelMode();
            } else {
              dlPrecise.showMass();
            }

            break;
          }
          case 1: {
            console.log('do add profile request');

            dlPrecise.ctx.putImageData(
              dlPrecise.preDropDownPixels.pixels,
              dlPrecise.preDropDownPixels.x,
              dlPrecise.preDropDownPixels.y
            );
            dlPrecise.preDropDownPixels = null;
            dlPrecise.dropDownMenuShowing = noDropdownMenu;
            if (dlPrecise.screenPixelMode == true) {
              //dlPrecise.showMassScreenPixelMode();
            } else {
              dlPrecise.showMass();
            }
            dlPrecise.doAddMarginProfile();
            // dlPrecise.processingRequest = false;
            break;
          }
          case 2: {
            dlPrecise.ctx.putImageData(
              dlPrecise.preDropDownPixels.pixels,
              dlPrecise.preDropDownPixels.x,
              dlPrecise.preDropDownPixels.y
            );
            dlPrecise.preDropDownPixels = null;
            dlPrecise.dropDownMenuShowing = noDropdownMenu;
            console.log('do select profile request');
            dlPrecise.processingRequest = false;
            break;
          }
          case 3: {
            dlPrecise.uploadLesionToDLPreciseLDB3();

            dlPrecise.ctx.putImageData(
              dlPrecise.preDropDownPixels.pixels,
              dlPrecise.preDropDownPixels.x,
              dlPrecise.preDropDownPixels.y
            );
            dlPrecise.preDropDownPixels = null;
            dlPrecise.dropDownMenuShowing = noDropdownMenu;
            if (dlPrecise.screenPixelMode == true) {
              // dlPrecise.showMassScreenPixelMode();
            } else {
              dlPrecise.showMass();
            }
            dlPrecise.processingRequest = false;
            break;
          }
        }
      }
    }
  }

  ///////////////////////////////////////
  doModifyMargin(imageXY) {
    var myTestIDName = 'testIDName01';
    var params = new Uint32Array(4);
    params[0] = 4; // command
    params[1] = dlPrecise.selectedMarginIndex; // selected Margin.
    params[2] = parseInt(imageXY.x) - dlPrecise.overlayDimensions.x;
    params[3] = parseInt(imageXY.y) - dlPrecise.overlayDimensions.y;
    dlPrecise.webSocket.send(params);
    dlPrecise.webSocket.send(myTestIDName);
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
  processEditXYPoint(event) {
    var pt = { x: event.offsetX, y: event.offsetY };

    var imageXY;

    if (dlPrecise.screenPixelMode == true) {
      imageXY = pt;
    } else {
      imageXY = cornerstone.canvasToPixel(dlPrecise.element, pt);
    }
    dlPrecise.doModifyMargin(imageXY);
  }

  ///////////////////////////////
  getMagnification(theMag) {
    const testDistance1 = { x: 50, y: 0 };

    const testImageXY1 = cornerstone.pixelToCanvas(
      dlPrecise.element,
      testDistance1
    );

    const testDistance2 = { x: 0, y: 0 };
    const testImageXY2 = cornerstone.pixelToCanvas(
      dlPrecise.element,
      testDistance2
    );

    let difference = Math.abs(testImageXY2.x - testImageXY1.x);

    theMag.screen = difference / 50;
    theMag.source = 50 / difference;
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
  clearMassViewArea() {
    if (dlPrecise.beforeScreenPixelModeArea == null) {
      return;
    }

    let beforeScreenPixelModeArea = dlPrecise.beforeScreenPixelModeArea;

    let dirtyPixels = dlPrecise.drawCanvasMassViewCtx.getImageData(
      beforeScreenPixelModeArea.x,
      beforeScreenPixelModeArea.y,
      beforeScreenPixelModeArea.endX - beforeScreenPixelModeArea.x + 1,
      beforeScreenPixelModeArea.endY - beforeScreenPixelModeArea.y + 1
    );

    dlPrecise.ctx.putImageData(
      dirtyPixels,
      beforeScreenPixelModeArea.x,
      beforeScreenPixelModeArea.y
    );
  }
  //////////////////////////////////////////////
  processMouseUp(event) {
    if (dlPrecise == null) {
      return;
    }

    if (dlPrecise.processingRequest == true) {
      // check if processing edit request
      if (dlPrecise.inEditPointMode == true) {
        if (dlPrecise.dropDownMenuShowing == noDropdownMenu) {
          console.log('do process Edit XY Point');
          dlPrecise.processEditXYPoint(event);
        } else {
          let pt = { x: event.offsetX, y: event.offsetY };
          let imageXY;
          if (dlPrecise.screenPixelMode == true) {
            imageXY = pt;
          } else {
            imageXY = cornerstone.canvasToPixel(dlPrecise.element, pt);
          }

          let buttonIndex = dlPrecise.getButtonIndexVertical(
            dlPrecise.dropDownMenuClickArea,
            imageXY,
            screenIconButtonHeight
          );

          if (buttonIndex != 3) {
            return;
          }
          dlPrecise.dropDownMenuShowing = noDropdownMenu;
          dlPrecise.ctx.putImageData(
            dlPrecise.preDropDownPixels.pixels,
            dlPrecise.preDropDownPixels.x,
            dlPrecise.preDropDownPixels.y
          );
          dlPrecise.preDropDownPixels = null;
          dlPrecise.inEditPointMode = false;
          dlPrecise.dlCanvas.style.cursor = 'default';
          dlPrecise.processingRequest = false;
        }
        return;
      }
      console.log('ignore mouse up');
      return;
    }

    if (event.button == 2) {
      dlPrecise.rightMouseDown = false;
      return;
    }

    dlPrecise.processingRequest = true;

    if (dlPrecise.inMassViewMode == true) {
      if (dlPrecise.screenPixelMode == true) {
        dlPrecise.clearMassViewArea();
        dlPrecise.inMassViewMode = false;
        dlPrecise.dlCanvas.style.cursor = 'default';

        dlPrecise.sliceIndexArray = new Array();
        dlPrecise.sliceIndexArray.push({
          sliceID: dlPrecise.currentCSImageID,
          marginIndex: 0,
        });
        dlPrecise.doOneClickSegementationScreenPixels(null);
      } else {
        if (dlPrecise.preWriteImagePixels != null) {
          dlPrecise.inMassViewMode = false;
          dlPrecise.dlCanvas.style.cursor = 'default';
          dlPrecise.doDLPointAndClick();
        }
      }
    } else {
      console.log('**** process button click');
      dlPrecise.processButtonClick(event);
    }
  }

  ////////////////////////////////////
  processMouseDown(e) {
    if (dlPrecise.processingRequest == true) {
      if (dlPrecise.activeBitmapWidthHeightTable != null) {
        let lastCanvasXYRad =
          dlPrecise.activeBitmapWidthHeightTable.lastCanvasXYRad;
        lastCanvasXYRad.startDragX = e.offsetX;
        lastCanvasXYRad.startDragY = e.offsetY;
      }
      return;
    }
    dlPrecise.rightMouseDown = true;
  }

  /////////////////////////
  getDistanceTwoPoints(x1, x2, y1, y2) {
    return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2));
  }

  ////////////////////////////////
  checkForSettingWidthHeightBitmap(e) {
    if (dlPrecise.activeBitmapWidthHeightTable != null) {
      let table = dlPrecise.activeBitmapWidthHeightTable;

      if (e.buttons != 0) {
        e.stopImmediatePropagation();

        let lastCanvasXYRad = table.lastCanvasXYRad;

        // shrink or grow.
        let startPointDistance = parseInt(
          dlPrecise.getDistanceTwoPoints(
            lastCanvasXYRad.x,
            lastCanvasXYRad.startDragX,
            lastCanvasXYRad.y,
            lastCanvasXYRad.startDragY
          )
        );

        let endPointDistance = parseInt(
          dlPrecise.getDistanceTwoPoints(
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
            lastCanvasXYRad.x + newRadius >= dlPrecise.dlCanvas.width ||
            lastCanvasXYRad.y + newRadius >= dlPrecise.dlCanvas.height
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

        dlPrecise.drawLastPreCirclePixels();
        dlPrecise.drawWHCircle(
          lastCanvasXYRad.x,
          lastCanvasXYRad.y,
          lastCanvasXYRad.rad
        );

        let sourcePixelLen =
          '' + parseInt(newRadius * 2 * dlPrecise.theMag.source) + 'px';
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
  checkForTurnOffEditPointMode(imageXY) {
    let mainIconClickArea = dlPrecise.mainIconClickArea;
    if (
      imageXY.x >= mainIconClickArea.left &&
      imageXY.x < mainIconClickArea.right &&
      imageXY.y >= mainIconClickArea.top &&
      imageXY.y < mainIconClickArea.bottom &&
      dlPrecise.dropDownMenuShowing == noDropdownMenu
    ) {
      let buttonIndex = dlPrecise.getButtonIndexHorizontal(
        mainIconClickArea,
        imageXY
      );
      let areaRect;
      let leftTopRawXY;
      let rightBotRawXY;
      let rawWidth;
      let rawHeight;

      if (buttonIndex == 0) {
        dlPrecise.dropDownMenuClickArea = {
          left: mainIconClickArea.left,
          right: mainIconClickArea.left + screenIconsWidth,
          top: mainIconClickArea.top + dropDownMenuYOffset,
          bottom:
            mainIconClickArea.top + dropDownMenuYOffset + screenIconsHeightFour,
        };
        areaRect = dlPrecise.dropDownMenuClickArea;

        // grab raw pixel before overwrithe.
        if (dlPrecise.screenPixelMode == false) {
          // grab raw pixel before overwrithe.
          leftTopRawXY = cornerstone.pixelToCanvas(dlPrecise.element, {
            x: areaRect.left,
            y: areaRect.top,
          });
          rightBotRawXY = cornerstone.pixelToCanvas(dlPrecise.element, {
            x: areaRect.right,
            y: areaRect.bottom,
          });
        } else {
          leftTopRawXY = { x: areaRect.left, y: areaRect.top };
          rightBotRawXY = { x: areaRect.right, y: areaRect.bottom };
        }

        rawWidth = rightBotRawXY.x - leftTopRawXY.x + 3; // 3 rounding error
        rawHeight = rightBotRawXY.y - leftTopRawXY.y + 3;

        dlPrecise.preDropDownPixels = {
          pixels: dlPrecise.ctx.getImageData(
            leftTopRawXY.x,
            leftTopRawXY.y,
            rawWidth,
            rawHeight
          ),
          x: leftTopRawXY.x,
          y: leftTopRawXY.y,
        };

        if (dlPrecise.screenPixelMode == true) {
          let image = dlPrecise.screenDropDown[dlPrecise.screenIconIndex];
          dlPrecise.drawPngOnCanvasPixels(
            image,
            areaRect.left,
            areaRect.top,
            image.width,
            image.height
          );
        } else {
          dlPrecise.ctx.drawImage(
            dlPrecise.screenDropDown[dlPrecise.screenIconIndex],
            areaRect.left,
            areaRect.top
          );
          // dlPrecise.ctx.drawImage(dlPrecise.screenDropDownEditOff[dlPrecise.screenIconIndex],
          // areaRect.left,areaRect.top);
        }
        dlPrecise.dropDownMenuShowing = screenDropdownMenu;

        return;
      }
    }
    // if dropdown drawn, clear it.
    if (dlPrecise.dropDownMenuShowing != noDropdownMenu) {
      let dropDownMenuClickArea = dlPrecise.dropDownMenuClickArea;
      if (
        imageXY.x < dropDownMenuClickArea.left ||
        imageXY.x > dropDownMenuClickArea.right ||
        imageXY.y < dropDownMenuClickArea.top - dropDownMenuYOffset ||
        imageXY.y > dropDownMenuClickArea.bottom
      ) {
        dlPrecise.dropDownMenuShowing = noDropdownMenu;
        dlPrecise.ctx.putImageData(
          dlPrecise.preDropDownPixels.pixels,
          dlPrecise.preDropDownPixels.x,
          dlPrecise.preDropDownPixels.y
        );
        dlPrecise.preDropDownPixels = null;
      }
    }
  }
  //////////////
  processMouseMoved(e) {
    if (dlPrecise.processingRequest == true) {
      // are we process and edit request and in edit
      if (dlPrecise.inEditPointMode == true) {
        let pt = { x: e.offsetX, y: e.offsetY };
        let imageXY;

        if (dlPrecise.screenPixelMode == true) {
          imageXY = pt;
        } else {
          imageXY = cornerstone.canvasToPixel(dlPrecise.element, pt);
        }
        dlPrecise.checkForTurnOffEditPointMode(imageXY);
        return;
      }
      dlPrecise.checkForSettingWidthHeightBitmap(e);
      return;
    }

    dlPrecise.lastMouseMoveEvent = e;

    // if mouse down not us ignore.
    if (e.buttons != 0) {
      return;
    }

    if (
      dlPrecise.screenPixelMode == true &&
      dlPrecise.backBufferCanvasValid == false
    ) {
      dlPrecise.setCanvasValid();
      return;
    }

    var pt = { x: e.offsetX, y: e.offsetY };
    var imageXY;

    if (dlPrecise.screenPixelMode == true) {
      imageXY = pt;
    } else {
      imageXY = cornerstone.canvasToPixel(dlPrecise.element, pt);
    }

    if (dlPrecise.inMassViewMode == false) {
      // check if have active area.
      if (dlPrecise.mainIconClickArea != null) {
        dlPrecise.checkInAreaAndProcess(imageXY);
      }
      return;
    }

    if (dlPrecise.screenPixelMode == false) {
      if (
        imageXY.x < 0 ||
        imageXY.y < 0 ||
        imageXY.x >= dlPrecise.ctImage.width ||
        imageXY.y >= dlPrecise.ctImage.height
      ) {
        return;
      }
    } else {
      if (
        imageXY.x < 0 ||
        imageXY.y < 0 ||
        imageXY.x >= dlPrecise.dlCanvas.width ||
        imageXY.y >= dlPrecise.dlCanvas.height
      ) {
        return;
      }
    }

    if (e.buttons == 0) {
      if (dlPrecise.processingRequest == false) {
        dlPrecise.processingRequest = true;

        if (dlPrecise.screenPixelMode == true) {
          dlPrecise.loadDLPreciseOverlayScreenPixelMode(pt, 0, 1);
        } else {
          dlPrecise.loadDLPreciseOverlay(imageXY);
        }
      }
    }
  }

  ///////////////////////////////////////////////
  processMouseWheel(e) {
    if (dlPrecise.rightMouseDown == false) {
      return;
    }

    e.stopImmediatePropagation();

    if (dlPrecise.processingRequest == true) {
      console.log('processing request == true');
      return;
    }

    dlPrecise.processingRequest = true;

    if (
      dlPrecise.inMassViewMode == false &&
      dlPrecise.marginArray != null &&
      dlPrecise.selectedMarginIndex >= 0
    ) {
      if (e.deltaY < 0) {
        dlPrecise.selectedMarginIndex--;
        if (
          dlPrecise.selectedMarginIndex < 0 ||
          dlPrecise.marginArray[dlPrecise.selectedMarginIndex] == null
        ) {
          dlPrecise.selectedMarginIndex = 0;
          dlPrecise.processingRequest = false;
          return;
        }
      } else {
        dlPrecise.selectedMarginIndex++;
        if (
          dlPrecise.selectedMarginIndex >= dlPrecise.marginCount ||
          dlPrecise.marginArray[dlPrecise.selectedMarginIndex] == null
        ) {
          dlPrecise.selectedMarginIndex = dlPrecise.marginCount - 1;
          dlPrecise.processingRequest = false;
          return;
        }
      }

      // check for old data and write out if ther.

      //  check if hit in non bitmap mofr.

      if (dlPrecise.screenPixelMode == true) {
        dlPrecise.setSliceSelectedIndex(dlPrecise.selectedMarginIndex);
        dlPrecise.showMassScreenPixelMode();
      } else {
        dlPrecise.showMass();
      }
    }
    dlPrecise.processingRequest = false;
  }

  /////////////////////////////
  socketConnectTimer() {
    if (dlPrecise == null) {
      dlPrecise = this;
    }
    let pixelCount = 0;

    dlPrecise.connectTimer = null;

    if (dlPrecise.webSocket == null) {
      startingDLPreciseFromClick = false;
      return;
    }

    if (dlPrecise.webSocket.readyState === 1 && dlPrecise.ctImage != null) {
      dlPrecise.socketIsReady();

      if (dlPrecise.screenPixelMode == true) {
        var myTestIDName = 'testIDName01';
        var params = new Uint32Array(6);
        params[0] = 6;
        params[1] = dlPrecise.ctImage.maxPixelValue;
        params[2] = 1111;
        params[3] = 1000; //dlPrecise.massViewWH;
        params[4] = 1000; //dlPrecise.massViewWH;
        pixelCount = dlPrecise.massViewWH * dlPrecise.massViewWH;
        params[5] = pixelCount * 4;

        dlPrecise.webSocket.send(params);
        dlPrecise.webSocket.send(myTestIDName);
      } else {
        var myTestIDName = 'testIDName01';
        var params = new Uint32Array(6);
        params[0] = 1;
        params[1] = dlPrecise.ctImage.maxPixelValue;
        params[2] = 1111;
        params[3] = dlPrecise.ctImage.width;
        params[4] = dlPrecise.ctImage.height;
        pixelCount = dlPrecise.ctImage.width * dlPrecise.ctImage.height;
        params[5] = pixelCount * 2;

        dlPrecise.webSocket.send(params);
        dlPrecise.webSocket.send(myTestIDName);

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

          let theChunk = dlPrecise.greyScaleBitmap.slice(chunkOffset, chunkEnd);
          dlPrecise.webSocket.send(theChunk);
          debugTotalBytesSent += theChunk.byteLength;
        }
        dlPrecise.greyScaleBitmap = null;
      }
      // free up the bitmap image.  It's big.

      // turn on mouse move
      dlPrecise.dlCanvas.addEventListener(
        'mousemove',
        dlPrecise.processMouseMoved
      );
      dlPrecise.dlCanvas.addEventListener(
        'mousedown',
        dlPrecise.processMouseDown
      );
      dlPrecise.dlCanvas.addEventListener('mouseup', dlPrecise.processMouseUp);

      // turn on mouse wheel even
      dlPrecise.dlCanvas.addEventListener('wheel', dlPrecise.processMouseWheel);
      return;
    }

    dlPrecise.secondsWaited += 0.5;
    if (dlPrecise.secondsWaited >= dlPrecise.secondsToWait) {
      dlPrecise.timerSocketConnectFailed();
      return;
    }
    dlPrecise.connectTimer = setTimeout(dlPrecise.socketConnectTimer, 500);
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
  doDLPointAndClick() {
    // redo overlay dimensions.
    let halfOffset = dlPrecise.pointAndClickWH / 2;
    dlPrecise.overlayDimensions.x =
      dlPrecise.overlayDimensions.xClick - halfOffset;
    dlPrecise.overlayDimensions.y =
      dlPrecise.overlayDimensions.yClick - halfOffset;
    dlPrecise.overlayDimensions.xEnd =
      dlPrecise.overlayDimensions.xClick + halfOffset;
    dlPrecise.overlayDimensions.yEnd =
      dlPrecise.overlayDimensions.yClick + halfOffset;

    var myTestIDName = 'testIDName01';
    var params = new Uint32Array(11);
    params[0] = 2; // command
    params[1] = dlPrecise.overlayDimensions.xClick;
    params[2] = dlPrecise.overlayDimensions.yClick;
    params[3] = dlPrecise.pointAndClickWH;
    params[4] = 0; //dlPrecise.magnifyPixels; // magnify
    params[5] = 0; // preFilter

    if (dlPrecise.postProcess == true) {
      params[6] = 1;
    } else {
      params[6] = 0;
    }
    params[7] = 0; // last overlay only
    params[8] = 0; // ignore black
    params[9] = 0; // return magnify margin
    params[10] = 20; // min shape PixelWh

    dlPrecise.webSocket.send(params);
    dlPrecise.webSocket.send(myTestIDName);
    dlPrecise.webSocket.send(dlPrecise.dbNames[dlPrecise.currentDBIndex].name);
  }

  ////////////////////////////////
  timerSocketConnectFailed() {
    console.log('timer socket connect Failed timeout');
    dlPreciseRetry();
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
  loadDLPreciseOverlayScreenPixelMode(canvasXY, postProcess, lastLayer) {
    let xPosInt = parseInt(canvasXY.x);
    let yPosInt = parseInt(canvasXY.y);

    let pixelLeft;
    let pixelTop;

    let pixelRight;
    let pixelBottom;

    let widthAndHeight;
    let widthAndHeightOffset;

    if (lastLayer == true) {
      pixelLeft = xPosInt - dlPrecise.massViewWHOffset;
      pixelTop = yPosInt - dlPrecise.massViewWHOffset;

      pixelRight = pixelLeft + dlPrecise.massViewWH - 1;
      pixelBottom = pixelTop + dlPrecise.massViewWH - 1;
      widthAndHeight = dlPrecise.massViewWH;
      widthAndHeightOffset = dlPrecise.massViewWHOffset;
    } else {
      pixelLeft = xPosInt - dlPrecise.pointAndClickWHOffset;
      pixelTop = yPosInt - dlPrecise.pointAndClickWHOffset;

      pixelRight = pixelLeft + dlPrecise.pointAndClickWH - 1;
      pixelBottom = pixelTop + dlPrecise.pointAndClickWH - 1;
      widthAndHeight = dlPrecise.pointAndClickWH;
      widthAndHeightOffset = dlPrecise.pointAndClickWHOffset;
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

    dlPrecise.greyScaleBitmap.fill(0);

    let pixelWidth = pixelRight - pixelLeft + 1;
    let pixelHeight = pixelBottom - pixelTop + 1;

    dlPrecise.serviceCallPixels = {
      pixels: dlPrecise.drawCanvasMassViewCtx.getImageData(
        pixelLeft,
        pixelTop,
        pixelWidth,
        pixelHeight
      ),
      x: pixelLeft,
      y: pixelTop,
    };

    let canvasPixels = new Uint32Array(
      dlPrecise.serviceCallPixels.pixels.data.buffer
    );

    let sourcePixelInc = 0;
    let xPos;
    let yPos;
    for (yPos = 0; yPos < pixelHeight; yPos++) {
      for (xPos = 0; xPos < pixelWidth; xPos++, sourcePixelInc++) {
        dlPrecise.greyScaleBitmap[yPos * widthAndHeight + xPos] =
          canvasPixels[sourcePixelInc];
      }
    }

    console.log('xPosInt ' + xPosInt + ' yPosInt ' + yPosInt);

    // pixelLeft -= leftPad;
    // pixelTop -= topPad;
    dlPrecise.overlayDimensions = {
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

    dlPrecise.webSocket.send(params);
    dlPrecise.webSocket.send(myTestIDName);
    dlPrecise.webSocket.send(dlPrecise.dbNames[dlPrecise.currentDBIndex].name);
    dlPrecise.webSocket.send(dlPrecise.greyScaleBitmap);
  }
  ////////////////////////////////////////
  loadDLPreciseOverlay(imageXY) {
    let xPos = parseInt(imageXY.x); // 665
    let yPos = parseInt(imageXY.y); // 917

    dlPrecise.overlayDimensions = {
      xClick: xPos,
      yClick: yPos,
      x: xPos - dlPrecise.massViewWHOffset,
      y: yPos - dlPrecise.massViewWHOffset,
      xEnd: xPos + dlPrecise.massViewWHOffset,
      yEnd: yPos + dlPrecise.massViewWHOffset,
    };

    var myTestIDName = 'testIDName01';
    var params = new Uint32Array(11);
    params[0] = 2; // command
    params[1] = dlPrecise.overlayDimensions.xClick;
    params[2] = dlPrecise.overlayDimensions.yClick;
    params[3] = dlPrecise.massViewWH;
    params[4] = 0; // magnify
    params[5] = 0; // preFilter
    params[6] = 0; // postProcess
    params[7] = 1; // last overlay only
    params[8] = 0; // ignore black
    params[9] = 0; // return magnify margin
    params[10] = 20; // min shape PixelWh

    dlPrecise.webSocket.send(params);
    dlPrecise.webSocket.send(myTestIDName);
    dlPrecise.webSocket.send(dlPrecise.dbNames[dlPrecise.currentDBIndex].name);
  }

  ////////////////////////////////////
  drawCurrentOverlayMouseMove() {
    if (dlPrecise != null) {
      if (dlPrecise.inMassViewMode == false) {
        if (dlPrecise.screenPixelMode == true) {
          dlPrecise.showMassScreenPixelMode();
        } else {
          dlPrecise.showMass();
        }
      } else {
        dlPrecise.clearLastDrawnArea();
        dlPrecise.copyPreWriteMassArea(0);
        dlPrecise.ctx.drawImage(
          dlPrecise.drawCanvasMassView,
          dlPrecise.overlayDimensions.x,
          dlPrecise.overlayDimensions.y,
          dlPrecise.massViewWH,
          dlPrecise.massViewWH
        );
      }
      dlPrecise.processingRequest = false;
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

export default {
  /**
   * Only required property. Should be a unique value across all extensions.
   */
  id,
  // onModeEnter({ servicesManager }) {
  //   console.table('onModeEnter', servicesManager);
  // },
  onModeExit({ servicesManager, extensionManager }) {
    // destroy dlprecise
    if (dlPrecise != null) {
      dlPrecise.destroy(dlPrecise);
      dlPrecise = null;
    }
  },
  getContextModule,
  getPanelModule,
  getViewportModule,
  getLayoutTemplateModule,
  getHangingProtocolModule,
  getCommandsModule({ servicesManager }) {
    return {
      definitions: {
        setToolActive: {
          commandFn: ({ toolName, element }) => {
            if (!toolName) {
              console.warn('No toolname provided to setToolActive command');
            }

            // check if deeplook
            if (toolName == 'deeplookview') {
              if (dlPrecise != null) {
                if (
                  dlPrecise.activeDownloadDLPreciseService != null ||
                  dlPrecise.connectTimer != null ||
                  startingDLPreciseFromClick == true
                ) {
                  return;
                }
              }
              if (clearDLPrecise() == false) {
                return;
              }

              dlPreciseConnectTrys = 0;
              dlPrecise = new DLPrecise(
                element,
                null,
                mammo2D.mView,
                mammo2D.seg,
                1
              );
            } else {
              // Set same tool or alt tool
              cornerstoneTools.setToolActiveForElement(element, toolName, {
                mouseButtonMask: 1,
              });
            }
          },
          storeContexts: [],
          options: {},
        },
      },
      defaultContext: 'ACTIVE_VIEWPORT::TRACKED',
    };
  },
};
