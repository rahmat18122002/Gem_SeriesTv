import React, { useState, useLayoutEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';

export interface TourStep {
  selector?: string;
  titleKey: string;
  contentKey: string;
  position?: 'top' | 'bottom' | 'left' | 'right' | 'center';
}

interface TourGuideProps {
  steps: TourStep[];
  onClose: () => void;
}

const TourGuide: React.FC<TourGuideProps> = ({ steps, onClose }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const [handPosition, setHandPosition] = useState({ top: -50, left: window.innerWidth / 2 });
  const [showTooltip, setShowTooltip] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  const currentStep = steps[stepIndex];

  useLayoutEffect(() => {
    setShowTooltip(false);
    if (!currentStep) return;

    // A function to proceed to the next step if the current one is invalid
    const proceedToNext = () => {
        if (stepIndex < steps.length - 1) {
            setStepIndex(stepIndex + 1);
        } else {
            handleClose();
        }
    };

    if (currentStep.selector) {
      const element = document.querySelector(currentStep.selector) as HTMLElement;
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
        
        const scrollTimer = setTimeout(() => {
             const rect = element.getBoundingClientRect();
             setTargetRect(rect);
             
             const position = currentStep.position || 'bottom';
             let newHandPos = { top: 0, left: 0 };
             
             switch(position) {
                case 'top':
                    newHandPos = { top: rect.bottom + 5, left: rect.left + rect.width / 2 };
                    break;
                case 'left':
                    newHandPos = { top: rect.top + rect.height / 2, left: rect.right + 5 };
                    break;
                case 'right':
                    newHandPos = { top: rect.top + rect.height / 2, left: rect.left - 30 };
                    break;
                case 'bottom':
                default:
                    newHandPos = { top: rect.top - 30, left: rect.left + rect.width / 2 };
                    break;
             }
             setHandPosition(newHandPos);
             
             const tooltipTimer = setTimeout(() => {
                setShowTooltip(true);
             }, 550);

             return () => clearTimeout(tooltipTimer);
        }, 300);
        return () => clearTimeout(scrollTimer);

      } else {
        proceedToNext();
      }
    } else { // For centered steps
      setTargetRect(null);
      setHandPosition({ top: -50, left: window.innerWidth / 2 });
      const tooltipTimer = setTimeout(() => setShowTooltip(true), 300);
      return () => clearTimeout(tooltipTimer);
    }
  }, [stepIndex, steps.length]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(onClose, 300);
  };

  const handleNext = () => {
    if (stepIndex < steps.length - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      handleClose();
    }
  };

  const highlightStyle: React.CSSProperties = targetRect
    ? {
        width: `${targetRect.width + 16}px`,
        height: `${targetRect.height + 16}px`,
        top: `${targetRect.top - 8}px`,
        left: `${targetRect.left - 8}px`,
        borderRadius: '8px',
        animation: 'pulse-shadow-overlay 2s infinite ease-in-out',
        pointerEvents: 'none',
      }
    : {
        width: '100vw',
        height: '100vh',
        top: 0,
        left: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        animation: 'fadeIn 0.3s ease-out'
    };

  const getArrowStyles = (): React.CSSProperties => {
    if (!targetRect || currentStep.position === 'center') return { display: 'none' };
    
    const position = currentStep.position || 'bottom';
    const arrowSize = 8;
    const bg = getComputedStyle(document.documentElement).getPropertyValue('--color-surface').trim();
    const commonStyles: React.CSSProperties = { position: 'absolute', width: 0, height: 0, borderStyle: 'solid', borderColor: 'transparent' };

    switch(position) {
        case 'top': return { ...commonStyles, top: '100%', left: '50%', transform: 'translateX(-50%)', borderWidth: `${arrowSize}px ${arrowSize}px 0 ${arrowSize}px`, borderTopColor: bg };
        case 'left': return { ...commonStyles, top: '50%', left: '100%', transform: 'translateY(-50%)', borderWidth: `${arrowSize}px 0 ${arrowSize}px ${arrowSize}px`, borderLeftColor: bg };
        case 'right': return { ...commonStyles, top: '50%', right: '100%', transform: 'translateY(-50%)', borderWidth: `${arrowSize}px ${arrowSize}px ${arrowSize}px 0`, borderRightColor: bg };
        case 'bottom': default: return { ...commonStyles, bottom: '100%', left: '50%', transform: 'translateX(-50%)', borderWidth: `0 ${arrowSize}px ${arrowSize}px ${arrowSize}px`, borderBottomColor: bg };
    }
  }

  const tooltipPositionStyle = (): React.CSSProperties => {
    if (!tooltipRef.current) return { opacity: 0 };
    if (!targetRect || currentStep.position === 'center') {
        return { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' };
    }
    
    const { offsetHeight: tooltipHeight, offsetWidth: tooltipWidth } = tooltipRef.current;
    const space = 15;
    let top = 0, left = 0;

    switch(currentStep.position) {
        case 'top':
            top = targetRect.top - tooltipHeight - space;
            left = targetRect.left + targetRect.width / 2 - tooltipWidth / 2;
            break;
        case 'left':
            top = targetRect.top + targetRect.height / 2 - tooltipHeight / 2;
            left = targetRect.left - tooltipWidth - space;
            break;
        case 'right':
            top = targetRect.top + targetRect.height / 2 - tooltipHeight / 2;
            left = targetRect.right + space;
            break;
        case 'bottom':
        default:
            top = targetRect.bottom + space;
            left = targetRect.left + targetRect.width / 2 - tooltipWidth / 2;
            break;
    }
    
    const margin = 8;
    left = Math.max(margin, Math.min(left, window.innerWidth - tooltipWidth - margin));
    top = Math.max(margin, Math.min(top, window.innerHeight - tooltipHeight - margin));
    return { top: `${top}px`, left: `${left}px` };
  };

  if (!currentStep) return null;
  
  const fullContent = t(currentStep.contentKey);

  return (
    <div className={`fixed inset-0 z-[1000] transition-opacity duration-300 ${isExiting ? 'opacity-0' : 'opacity-100'}`}>
      <div className="absolute transition-all duration-300 ease-in-out" style={highlightStyle} />
      
      <div
        className="tour-hand-pointer animate-hand-tap"
        style={{ top: `${handPosition.top}px`, left: `${handPosition.left}px` }}
        role="img"
        aria-hidden="true"
      >
        👆
      </div>

      {showTooltip && (
        <div
          key={stepIndex}
          ref={tooltipRef}
          className="absolute z-[1001] bg-brand-surface text-brand-text rounded-lg shadow-2xl p-4 w-72"
          style={{ ...tooltipPositionStyle(), animation: 'tooltip-fade-in-scale 0.4s ease-out forwards' }}
        >
          <div style={getArrowStyles()} />
          <h3 className="font-bold text-lg mb-2">{t(currentStep.titleKey)}</h3>
          <p className="text-sm text-brand-text-dim min-h-[4em]">
              {fullContent.split('').map((char, index) => (
                  <span
                      key={index}
                      className="tour-char-animate"
                      style={{ animationDelay: `${index * 0.03}s` }}
                  >
                      {char === ' ' ? '\u00A0' : char}
                  </span>
              ))}
          </p>
          <div className="flex justify-between items-center mt-4">
            <div className="text-xs text-brand-text-dim">
              {stepIndex + 1} / {steps.length}
            </div>
            <div>
              {stepIndex < steps.length - 1 && (
                  <button onClick={handleClose} className="text-sm text-brand-text-dim hover:text-brand-text px-3 py-1">
                  {t('tourSkip')}
                  </button>
              )}
              <button
                onClick={handleNext}
                className="bg-brand-primary text-white font-semibold px-4 py-1.5 rounded-md hover:bg-blue-500 transition-colors"
              >
                {stepIndex === steps.length - 1 ? t('tourFinish') : t('tourNext')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TourGuide;