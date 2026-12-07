import React, { useState } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
//quill
import 'react-quill-new/dist/quill.snow.css';


//
const modules = {
  toolbar:[
    [{ header: "1" }, { header: "2" }, { font: [] }],
    [{ size: [] }],
    ["bold", "italic", "underline", "strike", "blockquote"],
    [
      { list: "ordered" },
      { list: "bullet" },
      { indent: "-1" },
      { indent: "+1" },
    ],
    ["link"],
    ["code-block"],
    ["clean"],
  ],
  clipboard: {
    matchVisual: false,
  },
  
}

const Editor = () =>{
  const [content, setContent] = useState("");
  return(
    <ReactQuill 
      className=' bg-white shadow-sm rounded-md'
      value = {content}
      onchange = {setContent}
      theme = "snow"
      modules = {modules}
      placeholder = "type content..."
    />
  )
}

export default Editor;