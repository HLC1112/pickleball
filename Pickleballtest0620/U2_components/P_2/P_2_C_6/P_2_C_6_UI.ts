// import { calcTextareaHeight } from './P_2_C_6_util';
// import { useResizeObserver } from './P_2_C_6_util';

// export function useAutosize(props: any, textarea: any) {
//   const autosize = props.autosize;
//   if (!autosize || props.type !== 'textarea') return {};

//   const minRows = autosize.minRows;
//   const maxRows = autosize.maxRows;
  
//   const resizeTextarea = () => {
//     const style = calcTextareaHeight(textarea.value, minRows, maxRows);
//     textarea.value.style.height = style.height;
//     textarea.value.style.minHeight = style.minHeight;
//   };

//   useResizeObserver(textarea, resizeTextarea);
  
//   return {
//     resizeTextarea
//   };
// }