import React from "react";
interface ChildComponentsProps {
  count: number;
}
const ChildComponents = (props: ChildComponentsProps ) => {
    // const props = {
    //     count: 0,
    // }
  const { count } = props;
  return <div>ChildComponents: {count}</div>;
};

export default ChildComponents;
