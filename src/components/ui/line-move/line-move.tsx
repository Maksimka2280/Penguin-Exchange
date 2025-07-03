import React from 'react';

const LineMove = ({ percent = 0, color = '#fff' }) => {
  return (
    <div className="max-w-[195px] w-full h-[5px] bg-[#1f1f1f] rounded-full overflow-hidden z-50">
      <div
        className="h-full rounded-full transition-all duration-300"
        style={{ width: `${percent}%`, backgroundColor: color }}
      ></div>
    </div>
  );
};

export default LineMove;
