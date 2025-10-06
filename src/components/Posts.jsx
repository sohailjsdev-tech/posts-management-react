import { useEffect, useState } from "react";
import { deletePost, getPost } from "../api/PostApi"
import "../App.css"
import { Form } from "./Form";

export const Posts = () => {
    const [data, setData] = useState([])
    const [UpdateDataApi, setUpdateDataApi] = useState({})

    const getPostData = async () => {
        const result = await getPost();
        setData(result.data)
    };

    useEffect(() => {
        getPostData();
    }, []);


    // delete data
    const handleDeletePost = async (id) => {
        const res = await deletePost(id);

        if (res.status === 200) {
            const newData = data.filter((post) => {
                return post.id != id;
            });
            setData(newData);
        }
    };

    //handleUpdatePost
    const handleUpdatePost = (curElem) => setUpdateDataApi(curElem);

    return (
        <>
            <section className="section-form">
                <Form data={data} setData={setData} UpdateDataApi={UpdateDataApi} setUpdateDataApi={setUpdateDataApi} />
            </section>

            <section className="section-post">
                <ul className="ul">
                    {
                        data.map((curElem, i) => {
                            const { id, body, title } = curElem;

                            return (
                                <li key={i}>
                                    <span>{i+1}</span>
                                    <p>Title:{title}</p>
                                    <p>Body:{body}</p>
                                    <button className="edit" onClick={() => handleUpdatePost(curElem)}>Edit</button>
                                    <button className="btn" onClick={() => handleDeletePost(id)}>Delete</button>
                                </li>
                            )
                        })
                    }
                </ul>
            </section>
        </>
    )
}

