import { useState } from 'react';
import Panel from './Panel';

function Accordion() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div>
      <Panel 
        isActive={activeIndex === 0}
        onShow={() => handleToggle(0)}
      >
        <p>This is the content of Panel 1</p>
      </Panel>
      <Panel 
        isActive={activeIndex === 1}
        onShow={() => handleToggle(1)}
      >
        <p>This is the content of Panel 2</p>
      </Panel>
    </div>
  );
}

export default Accordion;

