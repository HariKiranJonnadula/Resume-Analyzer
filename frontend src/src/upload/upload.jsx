import { toast } from "react-toastify";
import Styles from "./upload.module.css";
import { useContext, useRef, useState } from "react";
import { usercontext } from "../appcontext";
import { useNavigate } from "react-router-dom";

function Uploadpage() {
    const { serviceURL } = useContext(usercontext);
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const [role, setRole] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isAnalysing, setIsAnalysing] = useState(false);

    const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    const formatFileName = (name) => {
        if (name.length <= 28) return name;
        return name.substring(0, 14) + "..." + name.substring(name.length - 10);
    };

    const handleSelectedFile = (file) => {
        if (!file) return;
        if (!allowedTypes.includes(file.type)) {
            toast.error("Upload a resume in PDF or DOC/DOCX format");
            if (fileInputRef.current) fileInputRef.current.value = "";
            setSelectedFile(null);
            return;
        }
        if (file.size > 2 * 1024 * 1024) {
            toast.error("Upload a file smaller than 2 MB");
            if (fileInputRef.current) fileInputRef.current.value = "";
            setSelectedFile(null);
            return;
        }
        setSelectedFile(file);
    };

    const validate = (event) => {
        handleSelectedFile(event.target.files?.[0]);
    };

    const handleDrop = (event) => {
        event.preventDefault();
        setIsDragging(false);
        const file = event.dataTransfer.files?.[0];
        handleSelectedFile(file);
    };

    const analysedoc = (event) => {
        event.preventDefault();
        if (role.trim() === "") {
            toast.warn("Role must not be empty");
            return;
        }
        if (!selectedFile) {
            toast.warn("Please upload your resume");
            return;
        }

        const formdata = new FormData();
        formdata.append("roles", role.trim());
        formdata.append("file", selectedFile);

        setIsAnalysing(true);
        fetch(`${serviceURL}/extract`, {
            method: "post",
            body: formdata,
            credentials: "include"
        })
            .then(response => {
                setIsAnalysing(false);
                if (response.ok) {
                    setRole("");
                    setSelectedFile(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                    navigate("/analysereport");
                } else {
                    setSelectedFile(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                    toast.error("Irrelevant resume or role");
                }
            })
            .catch(() => {
                toast.error("Network error");
                setIsAnalysing(false);
            });
    };

    return (
        <div className={Styles.container}>
            <div className={Styles.nav}>
                <h1 onClick={() => navigate("/")}>Resume Analyser</h1>
                <button type="button" onClick={() => navigate("/")}>Home</button>
            </div>

            <div className={Styles.wrapper}>
                <div className={Styles.uploadcontainer}>
                    <h2>Upload Resume</h2>
                    <p className={Styles.subtitle}>
                        Enter your target role and upload your resume for a detailed ATS review
                    </p>
                    <form id="upform" encType="multipart/form-data" onSubmit={analysedoc}>
                        <label className={Styles.uploadcontainerlabel} htmlFor="roles">
                            Target Role
                        </label>
                        <input
                            type="text"
                            autoComplete="off"
                            placeholder="e.g. Software Engineer"
                            name="roles"
                            id="roles"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        />
                        <label
                            htmlFor="resume"
                            className={`${Styles.fileinp} ${isDragging ? Styles.fileinpDragging : ""}`}
                            onDragOver={(e) => {
                                e.preventDefault();
                                setIsDragging(true);
                            }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={handleDrop}
                        >
                            <i className={`fa-solid fa-cloud-arrow-up ${Styles.uploadIcon}`}></i>
                            <p>Drag & drop your resume here, or click to browse</p>
                            <h5>Select File</h5>
                            <span id="indication" className={Styles.spn}>
                                {selectedFile ? formatFileName(selectedFile.name) : "No file selected"}
                            </span>
                        </label>
                        <input
                            ref={fileInputRef}
                            type="file"
                            name="file"
                            onChange={validate}
                            id="resume"
                            hidden
                            accept=".pdf,.doc,.docx"
                        />
                        <button type="submit" disabled={isAnalysing}>
                            <i className="fa-solid fa-wand-magic-sparkles"></i> Analyse Resume
                        </button>
                    </form>
                </div>

                <div className={Styles.guidelinescontainer}>
                    <h2>
                        <i className="fa-solid fa-circle-info"></i> Guidelines
                    </h2>
                    <ul>
                        <li>
                            <span>File Format: </span>Upload your resume in PDF or DOC/DOCX format only.
                        </li>
                        <li>
                            <span>File Size: </span>Ensure your file size is less than 2 MB.
                        </li>
                        <li>
                            <span>Language: </span>Upload your resume in English for accurate ATS analysis.
                        </li>
                    </ul>
                </div>
            </div>

            <div className={Styles.loadani} id="animate" style={{ display: isAnalysing ? "flex" : "none" }}>
                <div className={Styles.loadanimation}>
                    <div className={Styles.capstart}></div>
                    <div className={Styles.loadblock}></div>
                </div>
                <h1>Analysing Resume</h1>
            </div>
        </div>
    );
}

export default Uploadpage;
