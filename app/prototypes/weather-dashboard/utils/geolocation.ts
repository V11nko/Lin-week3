// Geolocation utilities
// Handles browser geolocation API for getting user's current position

interface GeolocationPosition {
  lat: number;
  lon: number;
}

interface GeolocationError {
  code: number;
  message: string;
}

// Get user's current location using browser geolocation API
export const getCurrentLocation = (): Promise<GeolocationPosition> => {
  return new Promise((resolve, reject) => {
    // Check if geolocation is supported
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser.'));
      return;
    }

    // Get current position
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      },
      (error: GeolocationError) => {
        let errorMessage = 'Unable to retrieve your location.';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied by user.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information is unavailable.';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out.';
            break;
          default:
            errorMessage = 'An unknown error occurred while retrieving location.';
            break;
        }
        
        reject(new Error(errorMessage));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      }
    );
  });
};

// Check if geolocation is supported
export const isGeolocationSupported = (): boolean => {
  return 'geolocation' in navigator;
};

// Request location permission (for future use)
export const requestLocationPermission = async (): Promise<boolean> => {
  if (!isGeolocationSupported()) {
    return false;
  }

  try {
    // Try to get current position to trigger permission request
    await getCurrentLocation();
    return true;
  } catch (error) {
    console.warn('Location permission denied or unavailable:', error);
    return false;
  }
};

