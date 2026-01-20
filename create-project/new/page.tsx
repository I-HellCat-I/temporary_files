// frontend/app/create-project/new/page.tsx
'use client'
import styles from './page.module.css';
import {useState} from 'react';
import {Project, PublishProject} from "@/api/project";
import ProjectPreview from "@/app/components/project-preview";
import GenericInfo from "@/app/create-project/new/generic-info";
import NavBar from "@/app/create-project/new/nav-bar";
import BillsInfo from "@/app/create-project/new/bills-info.tsx.bak";
import ProjectView from "@/app/components/project-view";
import {Message} from "@/api/api";
import MessageComponent from "@/app/components/message";
import Spinner from "@/app/components/spinner";

const STEPS = [
    { title: 'Основное', component: GenericInfo },
    { title: 'Счёт', component: BillsInfo }
]

const CreateProjectPage = () => {
    const [route, setRoute] = useState<number>(0);
    // Инициализация со snake_case полями
    const [project, setProject] = useState<Project>({
        id: -1,
        creator_id: 1, // Временно хардкодим ID организации (нужно брать из User -> Org)
        name: '',
        quick_peek: '',
        content: 'Описание проекта...',
        category: '',
        location: '',
        duration_days: 30,
        wanted_money: 0,
        current_money: 0,
        is_public: true,
        is_completed: false,
        monetization_type: "donation",
        quickPeekPictureFile: null,
    });

    const [response, setResponse] = useState<Message | null>(null)
    const [requestSent, setRequestSent] = useState<boolean>(false);

    const CurrentRoute = route < STEPS.length ? STEPS[route].component : ProjectView;

    return (
        <>
            <NavBar routes={STEPS.map(e => e.title)}
                    currentRoute={route < STEPS.length ? STEPS[route].title : 'preview'}
                    onPreviewClick={() => setRoute(STEPS.length)}
                    onRouteClick={rt => {setRoute(STEPS.findIndex(e => e.title === rt))}}/>
            <div className={styles.page_container}>
                <CurrentRoute project={project} setProject={setProject}>
                    <div className={styles.controls}>
                        {route > 0 &&
                            <button onClick={() => setRoute(route - 1)}
                                    className={styles.controls_btn + ' ' + styles.controls_btn_prev}>
                                Назад
                            </button>}

                        {route < STEPS.length - 1 &&
                            <button onClick={e => {
                                if (e.currentTarget.form?.reportValidity())
                                    setRoute(route + 1)
                                e.preventDefault()
                            }}
                                    className={styles.controls_btn + ' ' + styles.controls_btn_next}>
                                Вперёд
                            </button>}

                        <MessageComponent message={response}/>

                        {/* Кнопка публикации */}
                        {route == STEPS.length - 1 &&
                            <button disabled={requestSent} onClick={e => {
                                if (e.currentTarget.form?.reportValidity()) {
                                    setRequestSent(true);
                                    PublishProject(project, (msg) => {
                                        setResponse(msg);
                                        setRequestSent(false);
                                    })
                                }
                                e.preventDefault()
                            }}
                                    className={styles.controls_btn + ' ' + styles.controls_btn_next}>
                                {requestSent && <Spinner size={30} style={{margin: "-11px 0 -11px -32px", paddingRight: "32px"}}/>}
                                Опубликовать
                            </button>}
                    </div>
                </CurrentRoute>

                {/* Превью справа */}
                {route < STEPS.length && route == 0 && <ProjectPreview project={project}/>}
            </div>
        </>
    );
};

export default CreateProjectPage;