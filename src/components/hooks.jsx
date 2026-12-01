import React, { useState, useEffect } from 'react';

const Hooks = () => {
    const [time, setTime] = useState(new Date());
    
    useEffect(() => {
      const timerId = setInterval( () => {
        setTime(new Date());
      }, 1000);
      
      return () => clearInterval(timerId);
    }, []);
    
    return (
    <div>
      <h1>Hooks</h1>

      <h2>Example: Time: {time.toLocaleTimeString()}</h2>

      <div>
        Hooks Types:
        <ol>
          <li>
            <h3>State &amp; Form Hooks</h3>
            <ol>
              <li>useState <span className="green">(Most Used)</span></li>
              <li>useReducer <span className="green">(Commonly Used)</span></li>
              <li>useActionState <span className="pink">(Moderately Used)</span></li>
              <li>useFormStatus <span className="pink">(Moderately Used)</span></li>
              <li>useOptimistic <span className="red">(Minimally Used)</span></li>
            </ol>
          </li>
          <li>
            <h3>Context &amp; Ref Hooks</h3>
            <ol>
              <li>useContext <span className="green">(Most Used)</span></li>
              <li>useRef <span className="green">(Most Used)</span></li>
              <li>useImperativeHandle <span className="red">(Minimally Used)</span></li>
            </ol>
          </li>
          <li>
            <h3>Effect Hooks</h3>
            <ol>
              <li>useEffect <span className="green">(Most Used)</span></li>
              <li>useLayoutEffect <span className="pink">(Moderately Used)</span></li>
              <li>useEffectEvent <span className="red">(Minimally Used)</span></li>
              <li>useInsertionEffect <span className="red">(Minimally Used — mostly for CSS-in-JS libraries)</span></li>
            </ol>
          </li>
          <li>
            <h3>Performance Hooks</h3>
            <ol>
              <li>useMemo <span className="green">(Commonly Used)</span></li>
              <li>useCallback <span className="green">(Commonly Used)</span></li>
              <li>useTransition <span className="pink">(Moderately Used)</span></li>
              <li>useDeferredValue <span className="red">(Minimally Used)</span></li>
            </ol>
          </li>
          <li>
            <h3>Utility &amp; Library Hooks</h3>
            <ol>
              <li>useId <span className="pink">(Moderately Used)</span></li>
              <li>useSyncExternalStore <span className="red">(Minimally Used — mostly for state libraries)</span></li>
              <li>useDebugValue <span className="red">(Minimally Used — only for custom hook debugging)</span></li>
            </ol>
          </li>
        </ol>
      </div>
      
    </div>
  )
};

export default Hooks;