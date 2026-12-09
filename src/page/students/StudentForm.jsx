import React, { useEffect, useState } from 'react'
import { StudentService } from '../../service/StudentService';

const initalForm = {
    student_code: "",
    name: "",
    gender: "Male",
    email: "",
    major: "Information Technology"

}

const StudentForm = () => {

    const [data,setData] = useState([]);
    const [loading,setLoading] = useState(false);
    const [student,setStudent] = useState(initalForm);

    const fetchData = async () => {
        try{

            setLoading(true);
            const res = await StudentService.getAll();
            const result = res.data || res.data.data || res.data.data.data;
            setData(result);

        }
        catch(err) {
            console.log(err);
        }
        finally{
            setLoading(false);
        }
    }

    

    useEffect(() => {
        fetchData();
    },[])



    const onchange = (e) => {
        const {name,value} = e.target;
        setStudent((pre) => ({...pre,[name] : value}));
    }





    return (

        <div>StudentForm</div>

    )
}

export default StudentForm