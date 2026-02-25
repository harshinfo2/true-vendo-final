import { Rider } from '../models/Rider';

export const findNearestOnlineRider = async (coordinates: number[]) => {
  return Rider.findOne({
    isOnline: true,
    currentLocation: {
      $near: {
        $geometry: { type: 'Point', coordinates },
        $maxDistance: 10000
      }
    }
  });
};
