'use client';


import React, {Suspense, useEffect, useState} from "react";
import {GetUserById, User} from "@/api/user";
import {useSearchParams} from "next/navigation";
import {GetProjectById} from "@/api/project";
import styles from "@/app/project/page.module.css";
import Spinner from "@/app/components/spinner";
import Link from "next/link";
import ProjectView from "@/app/components/project-view";
import UserView from "@/app/components/user-view";


export default function page(){
    return (
        <Suspense>
            <Page_unwrapped />
        </Suspense>
    )
}


function Page_unwrapped(){
    const [user, setUser] = useState<User | undefined | null>(undefined)
    const params = useSearchParams()
    const [activeTab, setActiveTab] = useState<number>(0)

    return (
        <div className={styles.main}>
            <UserView/>
        </div>
    )

    useEffect(() => {
        const id = params.get('id')
        if (id == null) {
            setUser(null)
            console.log("Null Id")
        }
        else {
            GetUserById(+id).then(setUser)
            console.log(user)
        }
    }, []);

    if (user === undefined)
        return (
            <div className={styles.main}>
                <Spinner/>
            </div>
        )

    if (user === null)
        return (
            <div className={styles.main}>
                <h1>К сожалению данный пользователь не найден</h1> // TODO: Change
                <Link href="/" className={styles.main_link}>На главную</Link>
            </div>
        )

    return (
        <div className={styles.main}>
            <UserView />
        </div>
    )
}