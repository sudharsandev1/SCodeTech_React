import React from 'react'
import Course from './Course/Course.jsx'
import useFetch from './useFetch.jsx';


function CourseList() {

//   const[Courses,error]=useFetch('http://localhost:3001/courses');

    const [Courses, error, handleDelete] = useFetch('http://localhost:3001/courses');


    // function handleDelete(id) {
    //     const newCourses = Courses.filter((course) => course.id != id);
    //     setCourses(newCourses)
    // }
    if (!Courses) {
        return (<>
        {!error && <img src="data\assets\loading.gif" alt="" />}
            {error &&<p>{error}</p>}
        </>)
    }
    const sortedCourses = [...Courses].sort((a, b) => b.price - a.price);

    const courseList = sortedCourses.map((course) =>
        <Course
            show={true}
            key={course.id}
            name={course.name}
            content={course.content}
            image={course.image}
            price={course.price}
            delete={handleDelete}
            id={course.id}
        />
    );



    return (
        <>
            {courseList}
        </>
    );
}

export default CourseList