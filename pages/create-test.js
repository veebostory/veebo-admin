import React, { useState, useEffect, useRef, useContext } from 'react'
import { useRouter } from "next/router";
import { Api } from '@/services/service';
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import { MdCancel } from 'react-icons/md'
import { checkForEmptyKeys } from '@/services/InputsNullChecker';
import isAuth from '@/components/isAuth';
import { userContext } from './_app';
import moment from 'moment';
const JoditEditor = dynamic(() => import('jodit-react'), { ssr: false });
import dynamic from "next/dynamic";

function CreateTest(props) {
    const router = useRouter();
    const { id } = router.query
    const [subject, setSubject] = useState([]);
    const [quizzId, setQuizzId] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [open, setOpen] = useState(false);
    const [topic, setTopic] = useState(false);
    const [addSubjectName, setAddSubjectName] = useState('');
    const [addSubjectIcon, setAddSubjectIcon] = useState('');
    const [addTopicName, setAddTopicName] = useState('');
    const [topicData, setTopicData] = useState([])
    const fileInputField = useRef(null);
    const [user, setUser] = useContext(userContext);
    const [addQuestions, setAddQuestions] = useState({
        subject: "",
        time: "", //in minutes
        topic: "",

        questions: [
            {
                que: "",
                ans: "",
                reason: "",
                picture: '',
                option: [
                    {
                        title: "",
                        isTrue: false,
                        sign: "A"
                    },
                    {
                        title: "",
                        isTrue: false,
                        sign: "B"
                    },
                    {
                        title: "",
                        isTrue: false,
                        sign: "C"
                    },
                    {
                        title: "",
                        isTrue: false,
                        sign: "D"
                    },
                ]
            }
        ]

    });

    useEffect(() => {
        getSubject()
    }, []);



    const handleClose = () => {
        setOpen(false);
    };

    const handleCloseTopic = () => {
        setTopic(false);
    };

    const gettpoicbysubject = (sub_id) => {
        props.loader(true);
        Api("get", `getchapterbysubject/${sub_id}`, "", router).then(
            async (res) => {
                props.loader(false);
                if (res?.status) {
                    console.log(res);
                    setTopicData(res.data);
                } else {
                    props.toaster({ type: "success", message: res?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const hanledForm = (e) => {
        e.preventDefault();
        if (id) {
            updatequizz()
        } else {
            addQuizz()
        }
    }

    const addQuizz = () => {
        props.loader(true);
        Api("post", "add-quizz", addQuestions, router).then(
            async (res) => {
                props.loader(false);
                if (res?.status) {
                    setSubmitted(false);
                    router.push('/quizz-list')
                    setAddQuestions({
                        subject: "",
                        time: "", //in minutes
                        questions: [
                            {
                                que: "",
                                ans: "",
                                reason: "",
                                option: [
                                    {
                                        title: "",
                                        isTrue: false,
                                        sign: "A"
                                    },
                                    {
                                        title: "",
                                        isTrue: false,
                                        sign: "B"
                                    },
                                    {
                                        title: "",
                                        isTrue: false,
                                        sign: "C"
                                    },
                                    {
                                        title: "",
                                        isTrue: false,
                                        sign: "D"
                                    },
                                ]
                            }
                        ]
                    });
                    props.toaster({ type: "success", message: res?.data?.message });
                } else {
                    props.toaster({ type: "success", message: res?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const updatequizz = () => {
        props.loader(true);
        Api("post", `updatequizz/${id}`, addQuestions, router).then(
            async (res) => {
                props.loader(false);
                if (res?.status) {
                    setSubmitted(false);
                    router.push('/quizz-list')
                    setAddQuestions({
                        subject: "",
                        time: "", //in minutes
                        questions: [
                            {
                                que: "",
                                ans: "",
                                reason: "",
                                option: [
                                    {
                                        title: "",
                                        isTrue: false,
                                        sign: "A"
                                    },
                                    {
                                        title: "",
                                        isTrue: false,
                                        sign: "B"
                                    },
                                    {
                                        title: "",
                                        isTrue: false,
                                        sign: "C"
                                    },
                                    {
                                        title: "",
                                        isTrue: false,
                                        sign: "D"
                                    },
                                ]
                            }
                        ]
                    });
                    props.toaster({ type: "success", message: res?.data?.message });
                } else {
                    props.toaster({ type: "success", message: res?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const getSubject = () => {
        props.loader(true);
        Api("get", "get-subject", "", router).then(
            async (res) => {
                props.loader(false);
                if (res?.status) {
                    console.log(res);
                    setSubject(res.data);
                    if (id) {
                        getQuizzById()
                    }
                } else {
                    props.toaster({ type: "success", message: res?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const getQuizzById = () => {
        props.loader(true);
        Api("get", `getquizz/${id}`, "", router).then(
            async (res) => {
                props.loader(false);
                if (res?.status) {
                    console.log(res);
                    setAddQuestions(res.data);
                    gettpoicbysubject(res.data.subject)
                } else {
                    props.toaster({ type: "success", message: res?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };


    const addSubject = () => {
        if (!addSubjectName) {
            props.toaster({ type: "error", message: 'Subject Name is required' });
            return;
        }

        if (!addSubjectIcon) {
            props.toaster({ type: "error", message: 'Subject Icon is required' });
            return;
        }
        props.loader(true);
        const data = {
            name: addSubjectName,
            icon: addSubjectIcon
        }
        Api("post", "add-subject", data, router).then(
            async (res) => {
                props.loader(false);
                if (res?.status) {
                    setOpen(false)
                    getSubject()
                    setAddSubjectName('');
                    setAddSubjectIcon('')
                    props.toaster({ type: "success", message: res?.data?.message });
                } else {
                    props.toaster({ type: "success", message: res?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const addTopic = () => {
        if (!addTopicName) {
            props.toaster({ type: "error", message: 'Topic Name is required' });
            return;
        }
        props.loader(true);
        const data = {
            wholetopictitle: addTopicName,
            subject: addQuestions.subject,
            "subtopics": [{
                "title": "",
                "image": "",
                "file": "",
                "content": ""
            }]
        }
        Api("post", "add-chapter", data, router).then(
            async (res) => {
                props.loader(false);
                if (res?.status) {
                    setTopic(false)
                    // getSubject()
                    gettpoicbysubject(addQuestions.subject)
                    setAddTopicName('');
                    props.toaster({ type: "success", message: res?.data?.message });
                } else {
                    props.toaster({ type: "success", message: res?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    console.log(addQuestions)

    return (
        <div className="bg-white min-h-full py-10 px-5">
            <div className='border-2 rounded-[15px] border-dark-blue p-5'>
                <p className='text-2xl font-bold text-black MerriweatherSans'>{`${moment(new Date()).format('DD-MMM-YYYY')} , ${moment(new Date()).format('dddd')}`}</p>
                <p className='md:text-4xl text-3xl font-bold text-black MerriweatherSans pt-2'>Hello <span className='text-custom-orange'>{user?.fullName}</span></p>
            </div>

            <form className='border-2 border-custom-orange rounded-[15px] w-full mt-5 p-5 bg-custom-lightBlue' onSubmit={hanledForm}>

                <div className='grid md:grid-cols-3 grid-cols-1 w-full md:gap-5'>
                    <div>
                        <p className='text-black font-medium text-2xl'>Upload <span className='text-custom-orange'>Questions</span></p>
                        <div className='pt-3'>
                            <select value={addQuestions.subject}
                                required
                                onChange={(text) => {
                                    if (text.target.value === 'add') {
                                        setOpen(true);
                                    } else {
                                        setAddQuestions({
                                            ...addQuestions,
                                            subject: text.target.value,
                                        });
                                        console.log(text.target.value)
                                        gettpoicbysubject(text.target.value)
                                    }

                                }} className='bg-white p-2 rounded-[7px] outline-none text-black text-bas	font-bold md:mb-0 mb-2 border border-custom-blue md:w-full w-full' placeholder='Select Main Subject'>
                                <option className='p-5' value={''}>Select Main Subject</option>

                                {subject?.map((item, i) => (
                                    <option key={i} value={item?._id} className='p-5'>{item?.name}</option>
                                ))}
                                <option className='p-5 text-custom-orange font-bold' value={'add'}>+ Add Subject</option>
                            </select>
                            {submitted && addQuestions.subject === "" && (
                                <p className="text-red-700 mt-1">Select Main Subject is required</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <p className='text-black font-medium text-2xl'>Topic</p>
                        <div className='pt-3'>
                            <select value={addQuestions.topic}
                                required
                                onChange={(text) => {
                                    if (text.target.value === 'add') {
                                        if (addQuestions.subject === '') {
                                            props.toaster({ type: "error", message: 'Subject is required' });
                                            return
                                        }
                                        setTopic(true);
                                    } else {
                                        setAddQuestions({
                                            ...addQuestions,
                                            topic: text.target.value,
                                        });
                                    }

                                }} className='bg-white p-2 rounded-[7px] outline-none text-black text-bas	font-bold md:mb-0 mb-2 border border-custom-blue md:w-full w-full' placeholder='Select Main Subject'>
                                <option className='p-5' value={''}>Select Topic</option>

                                {topicData?.map((item, i) => (
                                    <option key={i} value={item?._id} className='p-5'>{item?.wholetopictitle}</option>
                                ))}
                                <option className='p-5 text-custom-orange font-bold' value={'add'}>+ Add Topic</option>
                            </select>
                            {submitted && addQuestions.subject === "" && (
                                <p className="text-red-700 mt-1">Select Topic is required</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <p className='text-custom-orange font-medium text-2xl pb-3'>Time (In Minutes)</p>
                        <input
                            className="outline-none p-2 w-full  border border-custom-blue rounded-[7px] bg-white"
                            type='number'
                            placeholder="Time"
                            min={0}
                            value={addQuestions.time}
                            required
                            onChange={(text) => {
                                setAddQuestions({
                                    ...addQuestions,
                                    time: text.target.value,
                                });
                            }}
                        />
                        {submitted && addQuestions.time === "" && (
                            <p className="text-red-700 mt-1">Time is required</p>
                        )}
                    </div>
                </div>

                {addQuestions?.questions?.map((item, i) => (<div key={i} className='border-2 border-custom-orange rounded-[15px] w-full mt-5 p-5'>
                    <div>
                        <p className='text-custom-orange font-medium text-2xl py-2'>Questions - {i + 1}</p>
                        <div className='grid md:grid-cols-2 grid-cols-1 gap-5 w-full'>
                            <div>
                                <textarea rows={6}
                                    className='w-full border border-custom-blue rounded-[7px] outline-none p-5 font-normal text-base	text-custom-blue'
                                    placeholder="Question"
                                    value={item?.que}
                                    required
                                    onChange={(text) => {
                                        item.que = text.target.value
                                        setAddQuestions({
                                            ...addQuestions,
                                        });
                                    }}
                                ></textarea>
                                {submitted && item?.que === "" && (
                                    <p className="text-red-700 mt-1">Questions is required</p>
                                )}
                            </div>
                            <div className='grid grid-cols-2 w-full gap-2'>
                                {item?.option?.map((opt, inx) => (
                                    <div>
                                        <input key={inx} className='border border-custom-blue  rounded-[7px] w-full h-[52px] bg-white text-custom-blue text-base font-normal flex justify-center items-center px-2 outline-none'
                                            placeholder={`Option ${opt?.sign}`}
                                            value={opt?.title}
                                            required
                                            onChange={(text) => {
                                                opt.title = text.target.value
                                                setAddQuestions({
                                                    ...addQuestions,
                                                });
                                            }}
                                        />
                                        {submitted && opt?.title === "" && (
                                            <p className="text-red-700 mt-1">{`Option ${opt?.sign} is required`}</p>
                                        )}
                                    </div>
                                ))}

                                {/* <input className='border border-custom-blue  rounded-[7px] w-full h-[52px] bg-white text-custom-blue text-base font-normal flex justify-center items-center px-2 outline-none' placeholder='Option 2' />
                                <input className='border border-custom-blue  rounded-[7px] w-full h-[52px] bg-white text-custom-blue text-base font-normal flex justify-center items-center px-2 outline-none' placeholder='Option 3' />
                                <input className='border border-custom-blue  rounded-[7px] w-full h-[52px] bg-white text-custom-blue text-base font-normal flex justify-center items-center px-2 outline-none' placeholder='Option 4' /> */}
                                <select value={item?.ans}
                                    required
                                    onChange={(text) => {
                                        console.log(text.target.value)
                                        item?.option?.forEach(f => {
                                            if (f.sign === text.target.value) {
                                                f.isTrue = true
                                            } else {
                                                f.isTrue = false
                                            }
                                        })
                                        item.ans = text.target.value
                                        // opt.title = text.target.value
                                        setAddQuestions({
                                            ...addQuestions,
                                        });
                                    }} className='bg-custom-blue p-2 rounded-[7px] outline-none text-white text-bas font-normal  border border-custom-blue md:w-full w-full h-[52px] col-span-2' placeholder='Correct option'>
                                    <option className='p-5' value={''}>Correct option</option>
                                    {item?.option?.map((opt, inx) => (<option key={inx} className='p-5' value={opt?.sign}>{opt?.sign}</option>))}
                                </select>
                                {submitted && item?.ans === "" && (
                                    <p className="text-red-700 mt-1">Correct Option is required</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className='w-full md:mt-10 mt-5'>
                        <div className='relative  border-2 border-dashed border-custom-blue py-[35px] px-5 rounded-md flex flex-col   items-center bg-white'>
                            <img src='/uploadImg.png' className='h-[60px] w-[60px]' />
                            <p className='text-custom-blue font-normal	text-base text-center'>Drag file here or Browse file for Upload</p>
                            <input
                                className='text-lg block w-full	border-none	normal-case absolute top-0 left-0 right-0 bottom-0 opacity-0'
                                type="file"
                                ref={fileInputField}
                                title=""
                                onChange={event => {
                                    const file = event.target.files[0];
                                    const reader = new FileReader();
                                    let key = event.target.name;
                                    reader.onloadend = () => {
                                        const base64 = reader.result;
                                        console.log(base64);
                                        item.picture = base64;
                                        setAddQuestions({
                                            ...addQuestions,

                                        });
                                    };
                                    if (file) {
                                        reader.readAsDataURL(file);
                                    }
                                }}
                            />
                        </div>
                        {submitted && item.image === "" && (
                            <p className="text-red-700 mt-1">Image is required</p>
                        )}
                    </div>

                    <div className='grid md:grid-cols-6 grid-cols-1 gap-5 w-full md:pt-10'>
                        <div className=' col-span-4'>
                            <p className='text-custom-orange font-medium text-2xl py-2'>Explanation</p>
                            {/* <textarea rows={3}
                                className='w-full border border-custom-blue rounded-[7px] outline-none p-5 font-normal text-base text-custom-blue'
                                placeholder='Explanation'
                                value={item?.reason}
                                onChange={(text) => {
                                    item.reason = text.target.value
                                    setAddQuestions({
                                        ...addQuestions,
                                    });
                                }}
                            ></textarea>
                            {submitted && item?.reason === "" && (
                                <p className="text-red-700 mt-1">Reason is required</p>
                            )} */}

                            <JoditEditor
                                className="editor max-h-screen overflow-auto !rounded-[5px]"
                                rows={10}
                                value={item?.reason}
                                onChange={newContent => {
                                    item.reason = newContent
                                    setAddQuestions({
                                        ...addQuestions,
                                    });
                                }}
                            />
                        </div>
                        <div className='md:pt-12 col-span-2'>
                            <button className='bg-custom-blue h-[52px] w-full rounded-[7px] text-white text-base font-normal flex justify-center items-center' onClick={() => {
                                setAddQuestions({
                                    ...addQuestions,
                                    questions: [
                                        ...addQuestions?.questions,
                                        {
                                            que: "",
                                            ans: "",
                                            reason: "",
                                            picture: '',
                                            option: [
                                                {
                                                    title: "",
                                                    isTrue: false,
                                                    sign: "A"
                                                },
                                                {
                                                    title: "",
                                                    isTrue: false,
                                                    sign: "B"
                                                },
                                                {
                                                    title: "",
                                                    isTrue: false,
                                                    sign: "C"
                                                },
                                                {
                                                    title: "",
                                                    isTrue: false,
                                                    sign: "D"
                                                },
                                            ]
                                        }
                                    ]
                                });
                            }}>Add More Questions</button>

                            <button className='bg-custom-blue h-[52px] md:w-full w-full rounded-[7px] text-white text-base font-normal flex justify-center items-center md:mt-5 mt-5'
                                onClick={() => {
                                    if (addQuestions?.questions?.length === 1) {
                                        addQuestions?.questions.splice(i, 1)
                                        addQuestions?.questions.push({
                                            que: "",
                                            ans: "",
                                            reason: "",
                                            option: [
                                                {
                                                    title: "",
                                                    isTrue: false,
                                                    sign: "A"
                                                },
                                                {
                                                    title: "",
                                                    isTrue: false,
                                                    sign: "B"
                                                },
                                                {
                                                    title: "",
                                                    isTrue: false,
                                                    sign: "C"
                                                },
                                                {
                                                    title: "",
                                                    isTrue: false,
                                                    sign: "D"
                                                },
                                            ]
                                        })
                                        console.log(addQuestions)
                                        setAddQuestions({ ...addQuestions })
                                    } else {
                                        addQuestions?.questions.splice(i, 1)
                                        console.log(addQuestions)
                                        setAddQuestions({ ...addQuestions })
                                    }
                                }}>Remove questions</button>

                        </div>
                    </div>
                </div>))}
                <div className='flex md:justify-start justify-center md:items-start items-center'>
                    {!id && <button className='bg-custom-blue h-[52px] w-60 rounded-[7px] text-white text-base font-normal flex justify-center items-center mt-5' type="submit">Submit</button>}
                    {id && <button className='bg-custom-blue h-[52px] w-60 rounded-[7px] text-white text-base font-normal flex justify-center items-center mt-5' type="submit">Update</button>}
                </div>
            </form>

            <div className="">
                <Dialog
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="draggable-dialog-title"
                >
                    <div className='md:w-[400px] w-[330px]'>
                        <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
                            <div className='flex justify-end items-end absolute right-[5px] top-[5px]'>
                                <MdCancel onClick={handleClose} className='h-8 w-8' />
                            </div>
                        </DialogTitle>
                        <DialogContent>
                            <div className="">
                                <p className="text-black text-lg font-semibold">Subject Name</p>
                                <input
                                    className="outline-none p-2 w-full  border border-custom-blue rounded-[7px] bg-white"
                                    type="text"
                                    placeholder="Name"
                                    value={addSubjectName}
                                    onChange={(text) => {
                                        setAddSubjectName(text.target.value);
                                    }}
                                />
                            </div>
                            <div className="pt-5">
                                <p className="text-black text-lg font-semibold">Icon</p>
                                <input
                                    className="outline-none p-2 w-full  border border-custom-blue rounded-[7px] bg-white"
                                    type="text"
                                    placeholder="Icon Url"
                                    value={addSubjectIcon}
                                    onChange={(text) => {
                                        setAddSubjectIcon(text.target.value);
                                    }}
                                />
                            </div>
                            <button className='bg-custom-blue h-[45px] w-full rounded-[7px] text-white text-base font-normal flex justify-center items-center md:mt-5 mt-5' onClick={addSubject}>Submit</button>
                        </DialogContent>
                        {/* <DialogActions className='!p-0 !flex !justify-center !items-center'></DialogActions> */}
                    </div>
                </Dialog>
            </div>

            <div className="">
                <Dialog
                    open={topic}
                    onClose={handleCloseTopic}
                    aria-labelledby="draggable-dialog-title"
                >
                    <div className='md:w-[400px] w-[330px]'>
                        <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
                            <div className='flex justify-end items-end absolute right-[5px] top-[5px]'>
                                <MdCancel onClick={handleCloseTopic} className='h-8 w-8' />
                            </div>
                        </DialogTitle>
                        <DialogContent>
                            <div className="">
                                <p className="text-black text-lg font-semibold">Topic Name</p>
                                <input
                                    className="outline-none p-2 w-full  border border-custom-blue rounded-[7px] bg-white"
                                    type="text"
                                    placeholder="Name"
                                    value={addTopicName}
                                    onChange={(text) => {
                                        setAddTopicName(text.target.value);
                                    }}
                                />

                            </div>
                            <button className='bg-custom-blue h-[45px] w-full rounded-[7px] text-white text-base font-normal flex justify-center items-center md:mt-5 mt-5' onClick={addTopic}>Submit</button>
                        </DialogContent>
                        {/* <DialogActions className='!p-0 !flex !justify-center !items-center'></DialogActions> */}
                    </div>
                </Dialog>
            </div>
        </div>
    )
}

export default isAuth(CreateTest)