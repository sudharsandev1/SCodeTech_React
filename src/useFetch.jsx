import { useState, useEffect } from 'react'
const useFetch =(url)=>{
    
    const [data, setData] = useState(null);
        const [error, SetError] = useState(null);
        useEffect(
            () => {
                setTimeout(() => {
                console.log("fetch the api ");
                fetch(url)
                    .then(response => {
                        if(!response.ok){
                            throw Error ("Clound not reterive the data");
                        }
                        console.log(response)
                        return response.json();
                    }
                    )
                    .then(data =>
                        setData(data)
                    )
                    .catch((error) => {
                        console.log(error.message);
                        SetError(error.message);
                    })
            },1000)
            }, []
        );
       
     
  function handleDelete(id) {
    if (!data) return;
    const newCourses = data.filter((course) => course.id !== id);
    setData(newCourses);
  }

  return [data, error, handleDelete];
    
}
export default useFetch;