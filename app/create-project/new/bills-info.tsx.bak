import {Project, ProjectAccount} from "@/api/project";
import styles from "./bills-info.module.css";
import {useEffect, useState} from "react";
import MaskInput from "@/app/components/mask-input";
import {SearchInput} from "@/app/components/search-input";
import {BIKs} from "@/app/globals";
import Image from "next/image";
import cross from "@/public/cross.svg"

const FILES: { [name: string]: { name: string, type: string, optional?: boolean }[] } = {
    'PHYSICAL': [
        {
            name: 'Страница с фотографией паспорта гражданина РФ',
            type: 'passportPageWithPhoto'
        },
        {
            name: 'Страница с пропиской паспорта гражданина РФ',
            type: 'passportPageWithPropiska'
        },
        {
            name: 'Свидетельство о постановке на учет физического лица в налоговом органе РФ (ИНН)',
            type: 'svidOPostanovkeNaUchetPhysLitsa'
        }],
    'LEGAL': [
        {
            name: 'Свидетельство о государственной регистрации юридического лица',
            type: 'svidOGosRegJurFace'
        },
        {
            name: 'Свидетельство о постановке на учет в налоговом органе по месту ее нахождения (ИНН/КПП)',
            type: 'svidOPostNaINN'
        },
        {
            name: 'Протокол о назначении лица, имеющего право без доверенности действовать от имени общества',
            type: 'protONaznLica'
        },
        {
            name: 'Уведомление или иной документ, подтверждающий право применения упрощенной системы налогообложения (если УСН)',
            type: 'uvedOPostNaUSN',
            optional: true
        },
        {
            name: 'Устав',
            type: 'deistvNaOsnovanii'
        }],
    'ENTREPRENEUR': [
        {
            name: 'Страница с фотографией паспорта индивидуального предпринимателя',
            type: 'passportPageWithPhoto'
        },
        {
            name: 'Страница с пропиской паспорта индивидуального предпринимателя',
            type: 'passportPageWithPropiska'
        },
        {
            name: 'Свидетельство о постановке на учет физического лица в налоговом органе РФ (ИНН)',
            type: 'svidOPostanovkeNaUchetPhysLitsa'
        },
        {
            name: 'Свидетельство о государственной регистрации физического лица в качестве индивидуального предпринимателя (ОГРНИП)',
            type: 'svidORegIndivPredp'
        },
        {
            name: 'Уведомление или иной документ, подтверждающий право применения упрощенной системы налогообложения (если УСН)',
            type: 'uvedOPostNaUSN',
            optional: true
        }]
}
export default function BillsInfo({project, setProject, children}: {
    project: Project,
    setProject: (project: Project) => void,
    children: React.ReactNode
}) {
    const [account, setAccount] = useState<ProjectAccount>({
        accountType: 'PHYSICAL',
        bic: '',
        rasSchot: '',
        korSchot: '',
        fio: '',
        inn: '',
        postAddress: '',
        actsOnTheBasisOf: '',
        representedBy: '',
        fullNameOfTheOrganization: '',
        abbreviatedNameOfTheOrganization: '',
        OGRN: '',
        KPP: '',
        legalAddress: '',
        actualAddress: '',
        IECertificateSeries: '',
        IECertificateNumber: '',
        IECertificateIssued: '',
        passportSeries: '',
        passportNumber: '',
        passportGivenBy: '',
        registrationAddress: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setAccount({...account, [e.target.name]: e.target.value});
    };

    useEffect(() => {
        setProject({...project, projectAccount: account})
    }, [account]);

    return (
        <form className={styles.main_container}>
            <h1 className={styles.page_title}>Счёт</h1>
            <p className={styles.welcome_text}>
                Убедитесь в правильности указанных вами платежных реквизитов для успешного перечисления денежных средств
                на ваш счет.
            </p>
            <div className={styles.main_content}>
                <div className={styles.content_wrapper}>
                    <div className={styles.left_section}>
                        <div className={styles.role_selection}>
                            <div className={styles.role_heading}>Вы выступаете как:</div>

                            <div className={styles.role_buttons}>
                                <label className={styles.option_btn}>Физическое лицо
                                    <input type='radio' name='user-type' defaultChecked={true}
                                           onInput={e => setAccount({...account, accountType: 'PHYSICAL'})}
                                    />
                                </label>
                                <label className={styles.option_btn}>Юридическое лицо
                                    <input type='radio' name='user-type'
                                           onInput={e => setAccount({...account, accountType: 'LEGAL'})}
                                    /></label>
                                <label className={styles.option_btn}>Индивидуальный предприниматель
                                    <input type='radio' name='user-type'
                                           onInput={e => setAccount({...account, accountType: 'ENTREPRENEUR'})}
                                    /></label>
                            </div>
                        </div>

                        <div className={styles.bank_details}>
                            {account.accountType === 'LEGAL' && <div className={styles.input_group}>
                                <label className={styles.input_title}>Действует на основании</label>
                                <input className={styles.text_input} value={account.actsOnTheBasisOf}
                                       onChange={handleChange} name='actsOnTheBasisOf' required
                                       placeholder="Устава" type="text"/>
                            </div>}

                            {account.accountType === 'LEGAL' && <div className={styles.input_group}>
                                <label className={styles.input_title}>В лице</label>
                                <input className={styles.text_input} value={account.representedBy}
                                       onChange={handleChange} name='representedBy' required
                                       placeholder="Генерального директора" type="text"/>
                            </div>}

                            <div className={styles.input_group}>
                                <label className={styles.input_title}>БИК</label>
                                <SearchInput placeholder='Введите БИК банка' value={account.bic}
                                             setValueAction={(bic: string) => setAccount({...account, bic: bic})}
                                             options={BIKs} onChange={handleChange} name='bic' required/>
                            </div>

                            <div className={styles.input_group}>
                                <label className={styles.input_title}>Расчетный счет</label>
                                <MaskInput className={styles.text_input} value={account.rasSchot}
                                           onChange={handleChange} name='rasSchot' required
                                           digits={20} placeholder='40808850011112627028'/>
                            </div>

                            <div className={styles.input_group}>
                                <label className={styles.input_title}>Корреспондентский счёт</label>
                                <MaskInput className={styles.text_input} value={account.korSchot}
                                           onChange={handleChange} name='korSchot' required
                                           digits={20} placeholder='30101810600000000957'/>
                            </div>

                            <div className={styles.input_group}>
                                <label className={styles.input_title}>ФИО</label>
                                <input className={styles.text_input} placeholder="Петров Петр Петрович"
                                       onChange={handleChange} name='fio' required
                                       type="text" value={account.fio}/>
                            </div>

                            {account.accountType === 'ENTREPRENEUR' &&
                                <>
                                    <div className={styles.input_group}>
                                        <label className={styles.input_title}>Свидетельство ИП серия</label>
                                        <MaskInput className={styles.text_input} value={account.IECertificateSeries}
                                                   onChange={handleChange} name='IECertificateSeries' required
                                                   digits={2} placeholder='66'/>
                                    </div>

                                    <div className={styles.input_group}>
                                        <label className={styles.input_title}>Свидетельство ИП номер</label>
                                        <MaskInput className={styles.text_input} value={account.IECertificateNumber}
                                                   onChange={handleChange} name='IECertificateNumber' required
                                                   digits={9} placeholder='004722222'/>
                                    </div>

                                    <div className={styles.input_group}>
                                        <label className={styles.input_title}>Свидетельство ИП выдано</label>
                                        <input className={styles.text_input} value={account.IECertificateIssued}
                                               onChange={handleChange} name='IECertificateIssued' required
                                               placeholder="ИФНС по Орджоникидзевскому району г. Екатеринбурга 04.07.2006 г."
                                               type="text"/>
                                    </div>
                                </>}

                            {account.accountType === 'LEGAL' && <div className={styles.input_group}>
                                <label className={styles.input_title}>Полное наименование организации</label>
                                <input className={styles.text_input} value={account.fullNameOfTheOrganization}
                                       onChange={handleChange} name='fullNameOfTheOrganization' required
                                       placeholder="Общество с ограниченной ответственностью «Шаблон»" type="text"/>
                            </div>}

                            {account.accountType === 'LEGAL' && <div className={styles.input_group}>
                                <label className={styles.input_title}>Сокращенное наименование организации</label>
                                <input className={styles.text_input} value={account.abbreviatedNameOfTheOrganization}
                                       onChange={handleChange} name='abbreviatedNameOfTheOrganization' required
                                       placeholder="ООО «Шаблон»" type="text"/>
                            </div>}

                            <div className={styles.input_group}>
                                <label className={styles.input_title}>ИНН</label>
                                <MaskInput className={styles.text_input} value={account.inn}
                                           onChange={handleChange} name='inn' required
                                           digits={12} placeholder='770708389312'/>
                            </div>

                            {(account.accountType === 'LEGAL' || account.accountType === 'ENTREPRENEUR') &&
                                <div className={styles.input_group}>
                                    <label className={styles.input_title}>ОГРН</label>
                                    <MaskInput className={styles.text_input} value={account.OGRN}
                                               onChange={handleChange} name='OGRN' required
                                               placeholder="1264749322635" type="text" digits={13}/>
                                </div>}

                            {account.accountType === 'LEGAL' && <div className={styles.input_group}>
                                <label className={styles.input_title}>КПП</label>
                                <MaskInput className={styles.text_input} value={account.KPP}
                                           onChange={handleChange} name='KPP' required
                                           placeholder="775001001" type="text" digits={9}/>
                            </div>}

                            {account.accountType === 'PHYSICAL' &&
                                <>
                                    <div className={styles.input_group}>
                                        <label className={styles.input_title}>Серия паспорта</label>
                                        <MaskInput className={styles.text_input} digits={4} placeholder='03 03'
                                                   onChange={handleChange} name='passportSeries' required
                                                   mask='__ __' value={account.passportSeries}/>
                                    </div>

                                    <div className={styles.input_group}>
                                        <label className={styles.input_title}>Номер паспорта</label>
                                        <MaskInput className={styles.text_input} value={account.passportNumber}
                                                   onChange={handleChange} name='passportNumber' required
                                                   digits={6} placeholder='330330'/>
                                    </div>

                                    <div className={styles.input_group}>
                                        <label className={styles.input_title}>Паспорт выдан</label>
                                        <input className={styles.text_input} value={account.passportGivenBy}
                                               onChange={handleChange} name='passportGivenBy' required
                                               placeholder="отделением района Богородское 25.07.2015, код 270-006"
                                               type="text"/>
                                    </div>


                                    <div className={styles.input_group}>
                                        <label className={styles.input_title}>Зарегистрирован по адресу</label>
                                        <input className={styles.text_input} value={account.registrationAddress}
                                               onChange={handleChange} name='registrationAddress' required
                                               placeholder="127000, Россия, г. Москва, ул. Мира, д. 12, кв. 67"
                                               type="text"/>
                                    </div>
                                </>}

                            {(account.accountType === 'LEGAL' || account.accountType === 'ENTREPRENEUR') && <>
                                <div className={styles.input_group}>
                                    <label className={styles.input_title}>Юридический адрес</label>
                                    <input className={styles.text_input} value={account.legalAddress}
                                           onChange={handleChange} name='legalAddress' required
                                           placeholder="127000, Россия, г. Москва, ул. Мира, д. 12, кв. 67"
                                           type="text"/>
                                </div>


                                <div className={styles.input_group}>
                                    <label className={styles.input_title}>Фактический адрес</label>
                                    <input className={styles.text_input} value={account.actualAddress}
                                           onChange={handleChange} name='actualAddress' required
                                           placeholder="127000, Россия, г. Москва, ул. Мира, д. 12, кв. 67"
                                           type="text"/>
                                </div>
                            </>}

                            <div className={styles.input_group}>
                                <label className={styles.input_title}>Почтовый адрес</label>
                                <input className={styles.text_input} value={account.postAddress}
                                       onChange={handleChange} name='postAddress' required
                                       placeholder="127000, Россия, г. Москва, ул. Мира, д. 12, кв. 67" type="text"/>
                            </div>
                        </div>

                        <div className={styles.document_upload}>
                            <div className={styles.upload_description}>
                                Для того, чтобы вы могли запустить проект, нам необходимы копии документов для
                                подготовки
                                договора, а так же для подачи отчетности в налоговые органы.
                                <br/>
                                JPEG, PNG, BMP или PDF. Максимальный размер одного файла 10 МБ.
                            </div>


                            <div className={styles.upload_items}>
                                {FILES[account.accountType].map(file => (
                                    <div className={styles.upload_item} key={file.name}>
                                        <p>{file.name}</p>
                                        {(account as unknown as { [key: string]: string })
                                                [file.type] &&
                                            <label className={styles.remove_button}>
                                                <p>
                                                    Файл прикреплён.
                                                </p>
                                                <Image src={cross} alt='удалить'
                                                       onClick={() => setAccount({
                                                           ...account,
                                                           [file.type]: null
                                                       })}/>
                                            </label>
                                        }
                                        {!((account as unknown as { [key: string]: string })
                                            [file.type]) && <label className={styles.upload_button}>
                                            <input type="file" name={file.type}
                                                   accept=".jpeg,.png,.bmp,.pdf" required={file.optional !== true}
                                                   onChange={(e) => {
                                                       const file1 = e.currentTarget.files?.[0]

                                                       setAccount({
                                                           ...account,
                                                           [file.type]: null
                                                       })

                                                       if (!file1) return;
                                                       if (file1.size > 10 * 1024 * 1024) {
                                                           e.currentTarget.setCustomValidity('Превышен максимальный размер файла!');
                                                           return;
                                                       }
                                                       const reader = new FileReader();
                                                       reader.onloadend = (ev) => {
                                                           if (ev.loaded !== ev.total || reader.result == null) return;

                                                           setAccount({
                                                               ...account,
                                                               [file.type]: new Uint8Array((reader.result as ArrayBuffer).slice())
                                                           })
                                                       }
                                                       reader.readAsArrayBuffer(file1);
                                                   }}
                                            />
                                            <span className={styles.upload_text}>Прикрепить</span>
                                        </label>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
                <div className={styles.info_section}>
                    <h3 className={styles.info_heading}>Где я могу найти эту информацию?</h3>
                    <p className={styles.info_paragraph}>
                        Эти данные можно получить на сайте вашего банка в личном кабинете, позвонив в банк или запросив
                        их у сотрудника отделения.
                    </p>

                    <h3 className={styles.info_heading}>Физическое лицо</h3>
                    <ul className={styles.info_list}>
                        <li className={styles.info_list_item}>
                            вам или вашему официальному представителю исполнилось 18 лет;
                        </li>
                        <li className={styles.info_list_item}>
                            вы или ваш официальный представитель являетесь гражданином РФ;
                        </li>
                        <li className={styles.info_list_item}>
                            у вас или вашего представителя есть документ, удостоверяющий личность, и адрес постоянной
                            регистрации;
                        </li>
                        <li className={styles.info_list_item}>
                            у вас или вашего представителя есть счет в любом российском банке, кредитная или дебетовая
                            карта.
                        </li>
                    </ul>

                    <h3 className={styles.info_heading}>Юридическое лицо</h3>
                    <ul className={styles.info_list}>
                        <li className={styles.info_list_item}>
                            зарегистрированное в РФ юридическое лицо, ИП или некоммерческая организация.
                        </li>
                    </ul>

                </div>
                {children}
            </div>
        </form>
    )
}