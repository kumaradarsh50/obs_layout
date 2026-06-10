import { dummyOverlayData } from '../data/dummyOverlayData.js';

export const overlayDataService = {
  getDummyData() {
    // Future live integrations should replace this service boundary, not the UI.
    return dummyOverlayData;
  },
};
