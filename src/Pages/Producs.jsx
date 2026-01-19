// import React, { useState, useEffect } from 'react'
// import axiosInstance from '../axiosinstance'

// export default function Producs() {


//     const [openModal, setOpenModal] = useState(false);
//     const [tables, setTables] = useState([]);

//     const [name, setName] = useState("");
//     const [description, setDescription] = useState("");

//     const fetchTables = async () => {
//         try {
//             const response = await axiosInstance.get("/Panel");
//             setTables(response.data);
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     useEffect(() => {
//         fetchTables();
//     }, []);

//     // const newTable = {
//     //     name: name,
//     //     description: description,
//     // };

//     const Newtables = [
//         {
//             id: 1,
//             image: '/img/table1.png',
//             name: 'Table 1',
//             description: 'Description',
//             cost: 100,
//             time: '2h',
//             from: '10:00',
//             to: '12:00',
//         },
//     ];


//     const createTable = async () => {
//         try {
//             await axiosInstance.post("/Panel", Newtables);
//             fetchTables();
//             setOpenModal(false);

//             setName("");
//             setDescription("");
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     const deleteTable = async (id) => {
//         try {
//             await axiosInstance.delete(`/Panel/${id}`);
//             fetchTables();
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     return (
//         <div>

//             <div className='pt-2'>
//                 {tables.map((table) => (
//                     <div key={table.id} className="bg-white border rounded-2xl mb-4 ">
//                         <div className="flex justify-between w-full py-5 px-10">

//                             <div className=''>
//                                 <img src={table.image} alt={table.name} />
//                             </div>

//                             <p>{table.name}</p>
//                             <p>{table.description}</p>
//                             <p>{table.cost}</p>
//                             <p>{table.time}</p>
//                             <p>{table.from}</p>
//                             <p>{table.to}</p>

//                             <button
//                                 className="bg-green-400 py-1 px-4 rounded-2xl"
//                                 onClick={() => setOpenModal(true)}
//                                 onClose={() => setOpenModal(false)}
//                             >
//                                 Edit
//                             </button>

//                             <button
//                                 className="bg-red-400 py-1 px-4 rounded-2xl"
//                                 onClick={() => deleteTable(table.id)}
//                             >
//                                 Delete
//                             </button>

//                         </div>
//                     </div>
//                 ))}
//             </div>

//         </div>
//     )
// }



import React, { useState, useEffect } from 'react';
import axiosInstance from '../axiosinstance';

export default function Producs() {
    const [openModal, setOpenModal] = useState(false);
    const [tables, setTables] = useState([]);

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [cost, setCost] = useState('');
    const [time, setTime] = useState('');
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');

    const fetchTables = async () => {
        try {
            const res = await axiosInstance.get('/Panel');
            setTables(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchTables();
    }, []);









    const createTable = async () => {
        const newTable = {
            image: '/img/table1.png',
            name,
            description,
            cost,
            time,
            from,
            to,
        };

        try {
            await axiosInstance.post('/Panel', newTable);
            fetchTables();
            setOpenModal(false);

            setName('');
            setDescription('');
            setCost('');
            setTime('');
            setFrom('');
            setTo('');
        } catch (err) {
            console.log(err);
        }
    };

    const deleteTable = async (id) => {
        try {
            await axiosInstance.delete(`/Panel/${id}`);
            fetchTables();
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>

            <button
                className="bg-green-400 py-2 px-6 rounded-2xl mb-4"
                onClick={() => setOpenModal(true)}
            >
                Add product
            </button>

            <div className="pt-2">
                {tables.map((table) => (
                    <div key={table.id} className="bg-white border rounded-2xl mb-4">
                        <div className="flex justify-between w-full py-5 px-10">

                            <img src={table.image} alt={table.name} />

                            <p>{table.name}</p>
                            <p>{table.description}</p>
                            <p>{table.cost}</p>
                            <p>{table.time}</p>
                            <p>{table.from}</p>
                            <p>{table.to}</p>
                            <button>Edit


                                
                            </button>
                            <button
                                className="bg-red-400 py-1 px-4 rounded-2xl"
                                onClick={() => deleteTable(table.id)}
                            >
                                Delete
                            </button>

                        </div>
                    </div>
                ))}
            </div>

            {openModal && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
                    <div className="bg-white p-6 rounded-2xl w-96">

                        <input
                            className="border w-full mb-2 p-2"
                            placeholder="Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <input
                            className="border w-full mb-2 p-2"
                            placeholder="Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />

                        <input
                            className="border w-full mb-2 p-2"
                            placeholder="Cost"
                            value={cost}
                            onChange={(e) => setCost(e.target.value)}
                        />

                        <input
                            className="border w-full mb-2 p-2"
                            placeholder="Time"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                        />

                        <input
                            className="border w-full mb-2 p-2"
                            placeholder="From"
                            value={from}
                            onChange={(e) => setFrom(e.target.value)}
                        />

                        <input
                            className="border w-full mb-2 p-2"
                            placeholder="To"
                            value={to}
                            onChange={(e) => setTo(e.target.value)}
                        />

                        <div className="flex justify-between mt-4">
                            <button
                                className="bg-green-400 px-4 py-2 rounded-2xl"
                                onClick={createTable}
                            >
                                Save
                            </button>

                            <button
                                className="bg-gray-300 px-4 py-2 rounded-2xl"
                                onClick={() => setOpenModal(false)}
                            >
                                Cancel
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}


