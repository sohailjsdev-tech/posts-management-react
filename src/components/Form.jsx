import { useEffect, useState } from "react"
import { postData, updateData } from "../api/PostApi";

export const Form = ({ data, setData, UpdateDataApi, setUpdateDataApi}) => {
    const [addData, setAddData] = useState({
        title: "",
        body: ""
    });
    
    let isEmpty = Object.keys(UpdateDataApi).length === 0;

    useEffect(() => {
        UpdateDataApi && setAddData({
            title: UpdateDataApi.title || "",
            body: UpdateDataApi.body || "",

        })
    }, [UpdateDataApi])


    //updatePostData
    const updatePostData = async () => {
            const res = await updateData(UpdateDataApi.id, addData)
            console.log(res);

            if (res.status === 200) {
                setData((prev) => {
                    return prev.map((curElem) => {
                        return curElem.id === res.data.id ? res.data : curElem;
                    });

                });
                setAddData({body:"", title:""})
                setUpdateDataApi({})
            }
    }


// post data function
    const handleInputChange = (e) => {
        const name = e.target.name;
        const value = e.target.value;

        setAddData((p) => {
            return {
                ...p,
                [name]: value,
            };
        });
    };

  
    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const action = e.nativeEvent.submitter.value;
        if (action === "ADD") {
            const res = await postData(addData)
    
            if ((res.status == 201)) {
                setData([...data, res.data]);
                setAddData({ title: "", body: "" })
            }
         }
         else if (action === "EDIT") {
            updatePostData()

        }
    }

    return (
        <form onSubmit={handleFormSubmit} className="section-form">
           
            <div>
                <label htmlFor="title"></label>
                <input type="text" placeholder="ADD TITLE" id="title" name="title" autoComplete="off"
                    value={addData.title}
                    onChange={handleInputChange}
                />
            </div>
            <div>
                <label htmlFor="body"></label>
                <input type="text" placeholder="ADD POST" id="body" name="body" autoComplete="off"
                    value={addData.body}
                    onChange={handleInputChange}
                />
            </div>
            <button type="submit" value={isEmpty ? "ADD" : "EDIT"}>{isEmpty ? "ADD" : "EDIT"}</button>
        </form>
    )
}