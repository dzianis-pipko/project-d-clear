import { FC } from "react";
import styles from "./cvsUploadFile.module.scss";
import { useCSVReader } from 'react-papaparse';
import type { Question, ResponseTypes } from "../../services/api/compaings";

interface CvsUploadFileProps {
    questionsLength: number; 
    setQuestions: (data: Question[]) => void;
}

const CvsUploadFile: FC<CvsUploadFileProps> = ({ questionsLength, setQuestions }) => {
    const { CSVReader } = useCSVReader();

    const handleFile = (data: { data: any[], errors: any[], meta: any[] }) => {

        const parsedQuestions: Question[] = data.data.map((row, i) => {
            const [text, type, choices] = row;
            
            const question: Question = {
                id: String(questionsLength + i + 1),
                text,
                type: type as ResponseTypes,
            };

            if (type === 'choice' && choices) {
                question.choices = choices?.split('|');
            }else if (type === 'choice_predefined') {
                question.choices = ['For', 'Against', 'Abstain'];
            }
            return question;
        });

        setQuestions(parsedQuestions);
    };

    return (
        <CSVReader
            onUploadAccepted={handleFile}
        >
            {({
                getRootProps,
            }: any) => (
                <>
                    <div className={styles.csvReader}>
                        <button type='button' {...getRootProps()} className={styles.browseFile}>
                            Browse file
                        </button>
                    </div>
                </>
            )}
        </CSVReader>
    )
};
export default CvsUploadFile;