interface IConfig {
  prevButton: HTMLElement | null
  nextButton: HTMLElement | null
  wrapper: HTMLElement | null
  train: HTMLElement | null
}

type TSlider = {
  init: (config: IConfig) => void
}

const VISIBLE_FRAMES_COUNT = 3;
const GAP = 20;

let wrapper: HTMLElement | null;
let train: HTMLElement | null;
let frames;
let FRAME_WIDTH: number;
let FRAMES_COUNT: number;
let TRAIN_WIDTH: number;

let isAtionFlag = false;

function prev(){
  if (isAtionFlag) {
    return
  }
  if (!train) {
    return
  }
  isAtionFlag = true;
  const currentMarginLeft = parseFloat(train.style.marginLeft);
  let newMarginLeft = currentMarginLeft + (FRAME_WIDTH + GAP);
  if (newMarginLeft >= 0) {
    newMarginLeft = 0
  }
  train.style.marginLeft = `${newMarginLeft}px`;
  setTimeout(() => isAtionFlag = false, 100);
}

function next(){
  if (isAtionFlag) {
    return
  }
  if (isAtionFlag) {
    return
  }
  if (!train) {
    return
  }
  isAtionFlag = true;
  const currentMarginLeft = parseFloat(train.style.marginLeft);
  let newMarginLeft = currentMarginLeft - (FRAME_WIDTH + GAP);
  if (wrapper && newMarginLeft < wrapper.offsetWidth - TRAIN_WIDTH) {
    newMarginLeft = wrapper.offsetWidth - TRAIN_WIDTH
  }
  train.style.marginLeft = `${newMarginLeft}px`;
  setTimeout(() => isAtionFlag = false, 100);
}

const scheduleSlider: TSlider = {
  init({
    prevButton,
    nextButton,
    wrapper: wrapperFromConfig,
    train: trainFromConfig,
  }: IConfig) {
    if (prevButton && nextButton) {
      prevButton.removeEventListener('click', prev);
      prevButton.addEventListener('click', prev);
      nextButton.removeEventListener('click', next);
      nextButton.addEventListener('click', next);
    }

    if (!wrapperFromConfig || !trainFromConfig) {
      return
    }

    wrapper = wrapperFromConfig;
    train = trainFromConfig;
    frames = train.children;

    wrapper.style.overflow = 'hidden';
    train.style.transition = 'margin-left 0.15s ease-in';
    train.style.gap = `${GAP}px`;

    FRAME_WIDTH = (wrapper.offsetWidth - ((VISIBLE_FRAMES_COUNT-1) * GAP) ) / VISIBLE_FRAMES_COUNT;
    Array.from(frames).forEach((fr) => {
      (fr as HTMLElement).style.width = `${FRAME_WIDTH}px`;
      (fr as HTMLElement).style.minWidth = `${FRAME_WIDTH}px`;
    })
    FRAMES_COUNT = frames.length;
    TRAIN_WIDTH = (FRAMES_COUNT * FRAME_WIDTH) + (GAP * (FRAMES_COUNT-1));
    train.style.width = `${TRAIN_WIDTH}px`;

    const diffBetweenTrainAndWrapper = TRAIN_WIDTH - wrapper.offsetWidth;

    if (diffBetweenTrainAndWrapper > 0) {
      train.style.marginLeft = `-${diffBetweenTrainAndWrapper}px`;
    }
  }
}

export default scheduleSlider
