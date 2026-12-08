import Styles from "./home.module.css";
import { useContext, useEffect, useState } from "react";
import { usercontext } from "../appcontext";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Home() {
    const navigate = useNavigate();
    const { islogged, username, isprevious, serviceURL, setusername, setislogged, setisprevious } = useContext(usercontext);
    const [isshow, setshow] = useState(false);
    const [isloading, setisloading] = useState(false);
    const [delloading, setdelloading] = useState(false);

    useEffect(() => {
        const func = (event) => {
            if (event.target.id !== "menu") {
                setshow(false);
            }
        };
        window.addEventListener("click", func);
        return () => window.removeEventListener("click", func);
    }, []);

    const logout = () => {
        setisloading(true);
        fetch(`${serviceURL}/logout`, { method: "post", credentials: 'include' })
            .then(response => {
                if (response.ok) {
                    setusername("");
                    setislogged(false);
                    setisprevious(false);
                    toast.success("Successfully logged out");
                    setisloading(false);
                    navigate("/login");
                } else {
                    toast.error("Unauthorised access");
                    setisloading(false);
                }
            })
            .catch(() => {
                toast.error("Logout failed");
                setisloading(false);
            });
    };

    function toggle() {
        setshow(prev => !prev);
    }

    const confirmagain = () => {
        document.getElementById("confirmdivdel").style.display = "flex";
    };

    const closedeldiv = () => {
        document.getElementById("confirmdivdel").style.display = "none";
    };

    const delaccount = () => {
        setdelloading(true);
        fetch(`${serviceURL}/deleteAccount`, { method: "post", credentials: 'include' })
            .then(response => {
                if (response.ok) {
                    setislogged(false);
                    document.getElementById("confirmdivdel").style.display = "none";
                    setdelloading(false);
                    setusername("");
                    setisprevious(false);
                    navigate("/login");
                    toast.success("Account deleted successfully");
                } else {
                    toast.error("Couldn't delete, try again!");
                    setdelloading(false);
                }
            })
            .catch(() => {
                toast.error("Network error");
                setdelloading(false);
            });
    };

    const upnavigate = () => {
        if (islogged) {
            navigate("/uploaddoc");
        } else {
            navigate("/login");
        }
    };

    return (
        <div className={Styles.container}>
            <div className={Styles.nav}>
                <h1 onClick={() => navigate("/")}>Resume Analyser</h1>
                {!islogged ? (
                    <Link to={"/login"}>
                        <button>Login</button>
                    </Link>
                ) : (
                    <h3 id="menu" onClick={toggle} className={Styles.profile}>
                        {(username?.[0] || "U").toUpperCase()}
                    </h3>
                )}
            </div>

            {isshow && islogged ? (
                <div id="menu" className={Styles.profilemenu}>
                    <h2 id="menu">{username}</h2>
                    <hr id="menu" />
                    <div id="menu" className={Styles.pmenusec}>
                        <button id="menu" onClick={logout} disabled={isloading}>
                            <i className="fa-solid fa-right-from-bracket"></i> Logout
                        </button>
                        <button onClick={confirmagain} id="menu" disabled={isloading}>
                            <span id="menu" className={Styles.del}>
                                <i className="fa-solid fa-trash-can"></i> Delete account
                            </span>
                        </button>
                    </div>
                </div>
            ) : null}

            <div className={Styles.heroCard}>
                <img
                    className={Styles.bg}
                    src="https://cdn.jsdelivr.net/gh/Mohamed-Imran-34/Datahub@main/Analysis.png"
                    alt="Resume Analysis Illustration"
                />

                <div className={Styles.core}>
                    <span className={Styles.badge}>AI-Powered Career Assistant</span>
                    <h1>Hello, Welcome!</h1>
                    <p>
                        Boost your career with Resume Analyser. Upload your resume to get instant
                        insights on ATS score, role-matched keywords, skills, and actionable improvements
                        to stand out and land your dream job.
                    </p>

                    <div className={Styles.features}>
                        <span><i className="fa-solid fa-gauge-high"></i> ATS Score</span>
                        <span><i className="fa-solid fa-magnifying-glass-chart"></i> Skill Insights</span>
                        <span><i className="fa-solid fa-briefcase"></i> Job Suggestions</span>
                    </div>

                    <div className={Styles.btncontainer}>
                        <button className={Styles.primaryBtn} disabled={isloading} onClick={upnavigate}>
                            <i className="fa-solid fa-wand-magic-sparkles"></i> Analyse Resume
                        </button>
                        {isprevious ? (
                            <button
                                className={Styles.secondaryBtn}
                                disabled={isloading}
                                onClick={() => navigate("/analysereport")}
                            >
                                <i className="fa-solid fa-clock-rotate-left"></i> Previous Analysis
                            </button>
                        ) : null}
                    </div>
                </div>
            </div>

            <div className={Styles.delcontainer} id='confirmdivdel'>
                <div className={Styles.confirmcontainer}>
                    <h3>Delete Account?</h3>
                    <p>
                        Are you sure you want to delete your account?
                        <br />
                        This permanently removes all your data and cannot be recovered.
                    </p>
                    <div className={Styles.confirmationbtns}>
                        <button className={Styles.notnow} disabled={delloading} onClick={closedeldiv}>
                            Cancel
                        </button>
                        <button className={Styles.confirmdel} disabled={delloading} onClick={delaccount}>
                            {delloading ? "Deleting..." : "Delete"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
