import { useContext, useEffect, useState } from "react";
import Styles from "./analyse.module.css";
import { Heat } from "@alptugidin/react-circular-progress-bar";
import { usercontext } from "../appcontext";
import { useNavigate } from "react-router-dom";

function Analyse() {
    const navigate = useNavigate();
    const [score, setscore] = useState(0);
    const [atsscore, setatsscore] = useState(0);
    const [pros, setpros] = useState([]);
    const [cons, setcons] = useState([]);
    const [sug, setsug] = useState([]);
    const [jobs, setjobs] = useState([]);
    const { serviceURL } = useContext(usercontext);
    const [isfetched, setisfetched] = useState(false);
    const [isloading, setisloading] = useState(true);

    useEffect(() => {
        setisloading(true);
        fetch(`${serviceURL}/lastReport`, { credentials: "include" })
            .then(response => {
                if (response.ok) {
                    return response.json();
                } else {
                    setisloading(false);
                    return null;
                }
            })
            .then(data => {
                if (data != null) {
                    setscore(data.score);
                    setatsscore(data.atsoptimizationscore);
                    setpros(data.pros || []);
                    setcons(data.cons || []);
                    setsug(data.suggestions || []);
                    setjobs(data.jobs || []);
                    setisfetched(true);
                }
                setisloading(false);
            })
            .catch(() => {
                setisloading(false);
            });
    }, [serviceURL]);

    return (
        <div className={Styles.container}>
            <div className={Styles.nav}>
                <h1 onClick={() => navigate("/")}>Resume Analyser</h1>
                <div className={Styles.navActions}>
                    <button type="button" onClick={() => navigate("/")}>Home</button>
                    <button type="button" className={Styles.primaryNavBtn} onClick={() => navigate("/uploaddoc")}>
                        New Analysis
                    </button>
                </div>
            </div>

            <div className={Styles.loadani} id="animate" style={{ display: isloading ? "flex" : "none" }}>
                <div className={Styles.loadanimation}>
                    <div className={Styles.capstart}></div>
                    <div className={Styles.loadblock}></div>
                </div>
                <h1>Preparing Report</h1>
            </div>

            {!isloading && isfetched ? (
                <div className={Styles.doc}>
                    <div className={Styles.report}>
                        <div className={Styles.scoreCard}>
                            <div className={Styles.sc1}>
                                <Heat
                                    progress={score}
                                    range={{ from: 0, to: 100 }}
                                    sign={{ value: "%", position: "end" }}
                                    showValue={true}
                                    revertBackground={true}
                                    text={"Overall Score"}
                                    sx={{
                                        barWidth: 7,
                                        bgColor: "#1e293b",
                                        bgStrokeColor: "#ffffff",
                                        valueSize: 13,
                                        textSize: 9,
                                        valueFamily: "Poppins",
                                        textFamily: "Poppins",
                                        valueWeight: "600",
                                        textWeight: "normal",
                                        textColor: "#cbd5e1",
                                        valueColor: "#ffffff",
                                        loadingTime: 1000,
                                        strokeLinecap: "round",
                                        valueAnimation: true
                                    }}
                                />
                            </div>
                        </div>

                        <div className={Styles.scoreCard}>
                            <div className={Styles.sc2}>
                                <Heat
                                    progress={atsscore}
                                    range={{ from: 0, to: 100 }}
                                    sign={{ value: "%", position: "end" }}
                                    showValue={true}
                                    revertBackground={true}
                                    text={"ATS Score"}
                                    sx={{
                                        barWidth: 7,
                                        bgColor: "#1e293b",
                                        bgStrokeColor: "#ffffff",
                                        valueSize: 13,
                                        textSize: 9,
                                        valueFamily: "Poppins",
                                        textFamily: "Poppins",
                                        valueWeight: "600",
                                        textWeight: "normal",
                                        textColor: "#cbd5e1",
                                        valueColor: "#ffffff",
                                        loadingTime: 1000,
                                        strokeLinecap: "round",
                                        valueAnimation: true
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    <div className={Styles.rev}>
                        <div className={Styles.pros}>
                            <h2>
                                <i className="fa-solid fa-circle-check"></i> Strengths
                            </h2>
                            <ul>
                                {pros.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className={Styles.cons}>
                            <h2>
                                <i className="fa-solid fa-triangle-exclamation"></i> Improvements
                            </h2>
                            <ul>
                                {cons.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className={Styles.sug}>
                            <h2>
                                <i className="fa-solid fa-wand-magic-sparkles"></i> Tips to Enhance
                            </h2>
                            <ul>
                                {sug.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        {jobs.length > 0 ? (
                            <div className={Styles.jobs}>
                                <h2>
                                    <i className="fa-solid fa-briefcase"></i> Suggested Jobs
                                </h2>
                                <div className={Styles.jobsGrid}>
                                    {jobs.map((item, index) => (
                                        <div className={Styles.jobidiv} key={index}>
                                            <h3 className={Styles.jobtitle}>{item.title}</h3>
                                            <div className={Styles.jobMeta}>
                                                <span className={Styles.metaBadge}>
                                                    <i className="fa-solid fa-building"></i>{" "}
                                                    {item.company?.display_name?.trim() || "Not specified"}
                                                </span>
                                                <span className={Styles.metaBadge}>
                                                    <i className="fa-solid fa-location-dot"></i>{" "}
                                                    {item.location?.display_name?.trim() || "Not specified"}
                                                </span>
                                                <span className={Styles.metaBadge}>
                                                    <i className="fa-solid fa-tag"></i>{" "}
                                                    {item.category?.label?.trim() || "Not specified"}
                                                </span>
                                            </div>
                                            <p className={Styles.jobdes}>{item.description}</p>
                                            <a
                                                className={Styles.joblink}
                                                href={item.redirect_url}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                Apply now <i className="fa-solid fa-arrow-up-right-from-square"></i>
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : null}
                    </div>
                </div>
            ) : !isloading ? (
                <div className={Styles.errorCard}>
                    <h1 className={Styles.errinfo}>
                        No report found or something went wrong. Please try again!
                    </h1>
                    <button type="button" className={Styles.retryBtn} onClick={() => navigate("/uploaddoc")}>
                        Upload a Resume
                    </button>
                </div>
            ) : null}
        </div>
    );
}

export default Analyse;
