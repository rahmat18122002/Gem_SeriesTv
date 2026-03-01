import { RefObject } from 'react';

// A simple check for iOS devices.
const isIOS = () => {
  if (typeof navigator === 'undefined') return false;
  return [
    'iPad Simulator',
    'iPhone Simulator',
    'iPod Simulator',
    'iPad',
    'iPhone',
    'iPod'
  ].includes(navigator.platform)
  // iPad on iOS 13+ detection
  || (navigator.userAgent.includes("Mac") && "ontouchend" in document);
}

/**
 * Checks if fullscreen mode is currently active, considering various browser prefixes.
 * @returns {boolean} True if an element is in fullscreen, false otherwise.
 */
const isFullscreenActive = (): boolean => {
    if (typeof document === 'undefined') return false;
    return !!(
        document.fullscreenElement ||
        (document as any).webkitFullscreenElement ||
        (document as any).mozFullScreenElement ||
        (document as any).msFullscreenElement
    );
};

/**
 * Enters fullscreen mode for a given element, with cross-browser fallbacks.
 * @param {HTMLElement} element The element to make fullscreen.
 */
const openFullscreen = (element: HTMLElement) => {
    if (element.requestFullscreen) {
        element.requestFullscreen().catch(err => console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`));
    } else if ((element as any).mozRequestFullScreen) { // Firefox
        (element as any).mozRequestFullScreen();
    } else if ((element as any).webkitRequestFullscreen) { // Chrome, Safari and Opera
        (element as any).webkitRequestFullscreen();
    } else if ((element as any).msRequestFullscreen) { // IE/Edge
        (element as any).msRequestFullscreen();
    }
};

/**
 * Exits fullscreen mode, with cross-browser fallbacks.
 */
const closeFullscreen = () => {
    if (typeof document === 'undefined') return;
    if (document.exitFullscreen) {
        document.exitFullscreen();
    } else if ((document as any).mozCancelFullScreen) { // Firefox
        (document as any).mozCancelFullScreen();
    } else if ((document as any).webkitExitFullscreen) { // Chrome, Safari and Opera
        (document as any).webkitExitFullscreen();
    } else if ((document as any).msExitFullscreen) { // IE/Edge
        (document as any).msExitFullscreen();
    }
};

/**
 * Toggles fullscreen mode intelligently.
 * It prioritizes the native video fullscreen API on iOS devices and falls back
 * to making the video element itself fullscreen on other platforms.
 * @param {RefObject<HTMLDivElement>} wrapperRef - A React ref to the container element (used as fallback).
 * @param {RefObject<HTMLVideoElement>} videoRef - A React ref to the video element.
 */
export const toggleFullscreen = (
    wrapperRef: RefObject<HTMLDivElement>,
    videoRef: RefObject<HTMLVideoElement>
) => {
    if (isFullscreenActive()) {
        closeFullscreen();
        return;
    }

    const videoElement = videoRef.current;
    const wrapperElement = wrapperRef.current;

    // Prioritize iOS-specific video fullscreen. The `webkitEnterFullscreen` method is
    // the required way to trigger the native player on iOS.
    if (isIOS() && videoElement && typeof (videoElement as any).webkitEnterFullscreen === 'function') {
        try {
            (videoElement as any).webkitEnterFullscreen();
            return; // Exit after attempting iOS native fullscreen
        } catch (e) {
            console.warn("iOS webkitEnterFullscreen failed, falling back to standard API.", e);
        }
    }
    
    // Standard fullscreen API for all other browsers, using the video element itself.
    if (videoElement) {
        openFullscreen(videoElement);
    } else if (wrapperElement) {
        // Fallback to wrapper if video element is not available for some reason
        openFullscreen(wrapperElement);
    }
};
