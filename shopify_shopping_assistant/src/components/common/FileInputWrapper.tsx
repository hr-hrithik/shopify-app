import React, { ReactNode, useEffect, useRef, useState } from 'react';

type Props = {
  id: string;
  children?: ReactNode;
  handleSelectedFiles: (files: File[]) => void;
};

function FileInputWrapper({ id, children, handleSelectedFiles }: Props) {
  const ref = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);

  useEffect(() => {
    if (files instanceof Array && files?.length) {
      handleSelectedFiles(files);
    }
  }, [files]);
  return (
    <>
      <input
        onChangeCapture={() => {
          setFiles([]);
        }}
        onChange={event => {
          const fileList = event?.target?.files;
          if (fileList) {
            const tempFilesList: File[] = [];
            for (const file of fileList) {
              tempFilesList.push(file);
            }
            setFiles(tempFilesList);
          }
          event.target.value = '';
        }}
        id={id}
        ref={ref}
        type={`file`}
        className={`hidden`}
      />
      <label htmlFor={id}>{children}</label>
    </>
  );
}

export default FileInputWrapper;
