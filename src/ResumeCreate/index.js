import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

import ResumeHeader from './ResumeCreate/Resume_Header';
import ResumePersonInfo from './ResumeCreate/Resume_Person_Info';
import EdTable from './ResumeCreate/Education';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <React.StrictMode>
        <ResumeHeader />
        <ResumePersonInfo />
        <EdTable />
    </React.StrictMode>
);
