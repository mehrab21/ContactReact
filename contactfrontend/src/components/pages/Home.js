import { useEffect, useState } from "react";
import { addContact, deleteContact, getAllContact, updateContact } from "../services/api";
function Home()
{
    const [userData, setUserData] = useState([]);
    const [editId, setEditId] = useState(null);
    const [formValues, setFormValues] = useState({ name: "", email: "", phoneNumber: "" });
    const editContactSubmit = (contact) =>
    {
        setEditId(contact.id);
        setFormValues({ name: contact.name, email: contact.email, phoneNumber: contact.phoneNumber });
    }
    const handleChange = (e) =>
    {
        setFormValues({ ...formValues, [e.target.name]: e.target.value });
    };
    
            getAllContact()
            .then((response) =>
            {
                console.log(response.data);
                setUserData(response.data);
            })
            .catch((error) => console.error("Error fetching data:", error));
    
    const deleteContactSubmit = (id) =>
    {
        if (!window.confirm("Are you sure you want to delete this contact")) return;
        deleteContact(id)
            .then(() =>
            {
                setUserData(prevData => prevData.filter(contact => contact.id !== id));
            })
            .catch((error) => console.error("Error deleting contact:", error));
    }

    const HandleSubmit = (e) =>
    {
        if (editId)
        {
            // Update contact
            updateContact(editId, formValues)
                .then(response =>
                {
                    setUserData(prev => prev.map(c => c.id === editId ? response.data : c));
                    setEditId(null);
                    setFormValues({ name: "", email: "", phoneNumber: "" });
                })
                .catch(error => console.error("Error updating contact:", error));
        } else
        {
            addContact(formValues)
                .then(response =>
                {
                    setUserData(prev => [...prev, response.data]);
                    setFormValues({ name: "", email: "", phoneNumber: "" });
                })
                .catch(error => console.error("Error adding contact:", error));
        }
    }
    const cancelEdit = () =>
    {
        setEditId(null);
        setFormValues({ name: "", email: "", phoneNumber: "" });
    };
    return (
        <div>
            <div className="row p-3">
                <div className="col-7">
                    <table className="table table-bordered table-striped" style={{ border: "2px solid #796c6cff" }}>
                        <thead>
                            <tr>
                                <th>Sr No</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone Number</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                userData.map((item, index) =>

                                    <tr key={item.id || index}>
                                        <td>{index + 1}</td>
                                        <td>{item.name}</td>
                                        <td>
                                            <a href={`mailto:${item.email}`}>
                                                {item.email}
                                            </a>
                                        </td>
                                        <td>
                                            <a href={`tel:${item.phoneNumber}`}>{item.phoneNumber}</a>
                                        </td>
                                        <td>
                                            <div>
                                                <button onClick={() => deleteContactSubmit(item.id)} className="btn btn-danger me-2">Delete</button>
                                                <button onClick={() => editContactSubmit(item)} className="btn btn-warning">Edit</button>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            }
                        </tbody>
                    </table>

                </div>
                <div className="col-5">
                    <div className="card shadow-sm p-5">
                        <form onSubmit={HandleSubmit}>
                            <div className="mb-2">
                                <label className="form-label">Name</label>
                                <input name="name" className="form-control" type="text" placeholder="Name" value={formValues.name}
                                    onChange={handleChange}
                                    required ></input>
                            </div>
                            <div className="mb-2">
                                <label className="form-label ">Email</label>
                                <input name="email" className="form-control" type="text" placeholder="email" value={formValues.email}
                                    onChange={handleChange}
                                    required></input>
                            </div>
                            <div className="mb-2">
                                <label className="form-label">Phone Number</label>
                                <input name="phoneNumber" className="form-control" type="text" placeholder="Phone Number" value={formValues.phoneNumber}
                                    onChange={handleChange}
                                    required></input>
                            </div>
                            <div className="mb-2 d-flex gap-2">
                                <button type="submit" className="form-control btn btn-primary">
                                    {editId ? "Update" : "Submit"}
                                </button>
                                {editId && (
                                    <button type="button" className="form-control btn btn-secondary" onClick={cancelEdit}>
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
