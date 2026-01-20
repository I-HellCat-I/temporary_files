'use client'
import styles from './project-view.module.css';
import Image from "next/image";
import {getProjectImageUrl, Project} from "@/api/project";
import avatar from "@/public/temp/avatar.png";
import rocket from "@/public/rocket.svg";
import image_bg from "@/public/image_bg.png";
import {useEffect, useRef} from "react";
import {useProjectImage} from "@/hooks/use-image";

export default function ProjectView({project}: {project: Project}) {
    const imageSrc = useProjectImage(
        project.quickPeekPictureFile,
        project.quick_peek_picture_path,
        image_bg
    );

    return (
        <div className={styles.project_card}>
            <div className={styles.content_wrapper}>
                <div className={styles.project_header}>
                    <div className={styles.media_container}>
                        <div className={styles.project_image_wrapper}>
                            <Image fill={true} alt="Фото проекта"
                                className={styles.project_image}
                                src={imageSrc}
                            />
                        </div>
                        <div className={styles.project_meta}>
                            {project.location && <div className={styles.location}>{project.location}</div>}
                            <div className={styles.category}>{project.category}</div>
                        </div>
                    </div>
                    <div className={styles.project_details}>
                        <h1 className={styles.project_title}>
                            {project.name}
                        </h1>
                        <div className={styles.project_description}>
                            {project.quick_peek}
                        </div>
                        <div className={styles.author_info}>
                            <div className={styles.author}>
                                <div className={styles.author_avatar}>
                                    <Image
                                        src={avatar}
                                        alt="Аватарка автора"
                                        className={styles.avatar_image}
                                    />
                                </div>
                                <div className={styles.author_details}>
                                    <div className={styles.publisher}>Издательство Flipsiders</div>
                                    <span className={styles.contact_link}>Написать автору</span>
                                </div>
                            </div>
                            <a href="#"
                               className={styles.projects_link}>
                                <Image
                                    alt='Ракета'
                                    src={rocket}
                                    className={styles.rocket_icon}
                                />
                                <span>2 проекта</span>
                            </a>
                            <div></div>
                        </div>
                        <div className={styles.investment_type}>
                            {/* TODO: Насрать сюда правильной логикой*/}
                            Принимает инвестиции и добровольные пожертвования
                        </div>
                        <div className={styles.funding_stats}>
                            <div className={styles.funding_amount}>
                                <div className={styles.amount}>{project.current_money} ₽</div>
                                <div className={styles.goal}>из {project.wanted_money} собрано</div>
                            </div>
                            <div className={styles.backers_info}>
                                {/*<div className={styles.backers_count}>63 спонсора</div>*/}
                                <div className={styles.time_left}>
                                    Осталось {project.duration_days} {getPlural(project.duration_days, 'день', 'дня', 'дней')} сбора</div>
                            </div>
                        </div>
                        <div className={styles.progress_container}>
                            <div className={styles.progress_bar}>
                                <div className={styles.progress_fill}/>
                            </div>
                        </div>
                        <div className={styles.actions}>
                            <a href="#"
                               className={styles.support_button}>
                                Поддержать
                            </a>
                            <div className={styles.like}>

                            </div>
                            <div className={styles.social_sharing}>
                                <div className={styles.share_buttons}>
                                    <button className={styles.share_button}>
                                        <span className={styles.share_icon + ' ' + styles.share_telegram}/>
                                    </button>
                                    <button className={styles.share_button}>
                                        <span className={styles.share_icon + ' ' + styles.share_vk}/>
                                    </button>
                                    <button className={styles.share_button}>
                                        <span className={styles.share_icon + ' ' + styles.share_ok}/>
                                    </button>
                                    <button className={styles.share_button}>
                                        <span className={styles.share_icon + ' ' + styles.share_whatsapp}/>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function getPlural(num: number, one: string, two: string, five: string): string {
    if (num % 100 >= 11 && num % 100 <= 19) {
        return five; // Special case for numbers 11-19
    }
    switch (num % 10) {
        case 1: return one;
        case 2:
        case 3:
        case 4: return two;
        default: return five;
    }
}