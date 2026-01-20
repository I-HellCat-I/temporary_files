'use client';
import ProjectView from "@/app/components/project-view";
import React, {Suspense, useEffect, useState} from "react";
import {useSearchParams} from "next/navigation";
import {GetProjectById, Project} from "@/api/project";
import Spinner from "@/app/components/spinner";
import Link from "next/link";
import styles from "./page.module.css"

const TABS = ["Проект", "Новости", "Комментарии", "Спонсоры"]
export default function Page(){
    return (
        <Suspense>
            <Page_unwrapped />
        </Suspense>
    )
}

function Page_unwrapped() {
    const [project, setProject] = useState<Project | undefined | null>(undefined)
    const params = useSearchParams()

    const [activeTab, setActiveTab] = useState<number>(0)

    useEffect(() => {
        const id = params.get('id')
        if (id == null) {
            setProject(null)
            console.log("Null Id")
        }
        else {
            GetProjectById(+id).then(setProject)
            console.log(project)
        }
    }, []);

    if (project === undefined)
        return (
            <div className={styles.main}>
                <Spinner/>
            </div>
        )

    if (project === null)
        return (
            <div className={styles.main}>
                <h1>К сожалению данный проект не найден</h1>
                <Link href="/" className={styles.main_link}>На главную</Link>
            </div>
        )

    return (
        <div className={styles.main}>
            <ProjectView project={project}/>
            <div className={styles.tabs}>
                {TABS.map((e, i) => (
                    <p className={i == activeTab ? styles.active : undefined}
                       onClick={() => setActiveTab(i)}>{e}</p>
                ))}
                <Link href='/create-project#faq'>F.A.Q.</Link>
            </div>
            <div className={styles.content}>
                {activeTab == 0 &&
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod
                        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
                        quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
                        cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
                        proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>}
            </div>
        </div>
    )
}
