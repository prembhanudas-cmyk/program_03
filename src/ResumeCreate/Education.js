import React from 'react';

class EdTable extends React.Component {
    render() {
        const education = [
            { id: 1, name: 'National Public School', place: 'Bengaluru', stddeg: '10th', grade: 'A+' },
            { id: 2, name: 'Indian Institute of Science', place: 'Bengaluru', stddeg: 'Under Graduate', grade: '9.8' }
        ];

        return (
            <table border="1">
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Place</th>
                    <th>Education</th>
                    <th>Grade</th>
                </tr>

                {education.map(educ => (
                    <EdRow key={educ.id} {...educ} />
                ))}
            </table>
        );
    }
}

class EdRow extends React.Component {
    render() {
        return (
            <tr>
                <td>{this.props.id}</td>
                <td>{this.props.name}</td>
                <td>{this.props.place}</td>
                <td>{this.props.stddeg}</td>
                <td>{this.props.grade}</td>
            </tr>
        );
    }
}

export default EdTable;
//npx create-react-app program3
//cd program3
// program3/
// └── src/
//     ├── ResumeCreate/
//     │   ├── Education.js
//     │   ├── Resume_Header.js
//     │   └── Resume_Person_Info.js
//     ├── App.js
//     ├── App.css
//     └── index.js
//npm start(final command)
