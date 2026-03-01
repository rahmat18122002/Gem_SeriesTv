
import React, { useEffect } from 'react';

const AdComponent: React.FC = () => {
    useEffect(() => {
        const container = document.getElementById('container-d6f6424f1a9204d41e2645c1f2726de5');
        if (!container) return;

        // Prevent script from being added multiple times on re-renders
        if (container.children.length > 0) {
            return;
        }

        const script = document.createElement('script');
        script.async = true;
        script.setAttribute('data-cfasync', 'false');
        script.src = '//pl27593921.revenuecpmgate.com/d6f6424f1a9204d41e2645c1f2726de5/invoke.js';

        container.appendChild(script);

    }, []);

    return (
        <div className="my-8 flex justify-center">
             <div id="container-d6f6424f1a9204d41e2645c1f2726de5"></div>
        </div>
    );
};

export default AdComponent;
