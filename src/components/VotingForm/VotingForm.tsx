import React, { ChangeEvent, useCallback, useMemo, useState } from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import styles from './votingForm.module.scss';
import TrashIcon from '../SvgIcons/TrashIcon';
import { useAppDispatch } from '../../hooks/redux';
import { createCompaingsThunk, updateCompaingsThunk } from '../../services/redux/reducers/manageCompaings/actions';
import { notification } from 'antd';
import { NotificationPlacement } from 'antd/es/notification/interface';
import { useNavigate } from 'react-router-dom';
import CvsUploadFile from '../CvsUploadFile/CvsUploadFile';
import { IForm, Question, ResponseTypes } from '../../services/api/compaings';
import { addDays, format } from 'date-fns';

interface VoutingFormProps {
  selectedItem: IForm | null;
}

const VotingForm: React.FC<VoutingFormProps> = ({ selectedItem }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const defaultFormValues = useMemo(() => {
    if(selectedItem?.id) {
      const values = { ...selectedItem };      
      delete values.document;
      values.start_date = format(new Date(values.start_date), 'yyyy-MM-dd')
      values.end_date = format(new Date(values.end_date), 'yyyy-MM-dd')
      return values;
    }
    
    return {
      title: '',
      description: '',
      json_data: {
        questions: []
      },
      start_date: format(new Date(), 'yyyy-MM-dd'),
      end_date: format(addDays(new Date(), 1), 'yyyy-MM-dd'),
    }
  
  }, [selectedItem]);

  const { control, register, handleSubmit, unregister, setValue, getValues, formState: { errors }, } = useForm<IForm>({
    defaultValues: defaultFormValues
  });
  const { fields: questionsFields, append: appendQuestion, remove: removeQuestion } = useFieldArray({
    control,
    name: 'json_data.questions',
  });

  const [proxyFile, setProxyFile] = useState(() => selectedItem?.document);
  // { label: 'text', value: 'text' }, { label: 'numeric', value: 'integer' },
  const [responseTypes] = useState([ { label: 'radio', value: 'choice' }, { label: 'for/against/abstain', value: 'choice_predefined' }]);
  const [responseTypeValues, setResponseTypeValues] = useState<ResponseTypes[]>(questionsFields.map((item) => item.type ?? 'text'));
  const isRadio = useCallback((responseType: string) => responseType === 'choice', []);
  const isChoise_predefined = useCallback((responseType: string) => responseType === 'choice_predefined', []);

  const [api, contextHolder] = notification.useNotification();

  const openNotification = (placement: NotificationPlacement, message: string) => {
    api.info({
      message,
      placement,
    });
  };

  const handleErrorResponse = (error: any) => {
    if (error.response) {
      openNotification('bottom', JSON.stringify(error.response.data, null, 2).length > 500 ? `Status - ${error.response?.status} ${JSON.stringify(error.response?.data, null, 2)?.slice(0, 500)}...` : `Status - ${error.response?.status} ${JSON.stringify(error.response.data, null, 2)}`);
    } else {
      openNotification('bottom', 'An error occurred while sending the request.');
    }
  };

  const handleAddAnswer = (qIndex: number) => {
    const question = getValues().json_data.questions[qIndex];

    if (isRadio(question.type)) {
      const updatedFields = [...getValues().json_data.questions];
      updatedFields[qIndex].choices = [...(updatedFields[qIndex].choices || []), ''];
      setValue('json_data.questions', updatedFields);
    }
  };

  const choicePredefinedList = useMemo(() => ['For', 'Against', 'Abstain'], []);

  const handleRemoveAnswer = (qIndex: number, ansIndex: number) => {
    const updatedFields = [...getValues().json_data.questions];
    updatedFields[qIndex].choices?.splice(ansIndex, 1);
    setValue('json_data.questions', updatedFields);
  };

  const handleAddQuestion = () => {
    const newQuestion = { id: String(getValues().json_data.questions.length + 1), text: '', type: 'choice_predefined', choices: choicePredefinedList };
    //@ts-ignore
    appendQuestion(newQuestion);
  };

  const handleRemoveQuestion = (index: number) => {
    removeQuestion(index);
  };

  const handleResponseTypeChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>, qIndex: number) => {
    const updatedResponseTypeValues = [...responseTypeValues];
    updatedResponseTypeValues[qIndex] = e.target.value as ResponseTypes;
    setResponseTypeValues(updatedResponseTypeValues);

    setValue(`json_data.questions[${qIndex}].type` as any, e.target.value);
    // setValue(`json_data.questions[${qIndex}].choices` as any, []);

    if (e.target.value !== 'choice' && e.target.value !== 'choice_predefined') {
      const updatedFields = [...getValues().json_data.questions];
      delete updatedFields[qIndex].choices;
      setValue('json_data.questions', updatedFields);
    } else {
      setValue(`json_data.questions[${qIndex}].choices` as any, []);
    }
  }, [getValues, responseTypeValues, setValue]);

  const handleSetQuestionsFromCsv = (data: Question[]) => {
    data.map(newQuestion => appendQuestion(newQuestion));
  }

  const handleChangeProxyFile = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setProxyFile(event.target.files[0].name);
      setValue('document', event.target.files[0]);
    }
  }

  const handleClearProxyFile = () => {
    setProxyFile('');
    unregister('document');
  }

  const onSubmit = async (data: IForm) => {
    const startDate = new Date(data.start_date);
    const endDate = new Date(data.end_date);

    if (endDate < startDate) {
      openNotification('bottom', 'End date cannot be earlier than start date.');
      return;
    }

    if(data.json_data.questions.length <= 0) {
      openNotification('bottom', 'Form cannot be empty.');
      return;
    }

    if (
      data.json_data.questions.some(
        (question) => !question.choices || question.choices.length === 0
      )
    ) {
      openNotification('bottom', 'Each question must have at least one answer choice.');
      return;
    }

    if (!selectedItem?.id) {
      const response = await dispatch(createCompaingsThunk(data));

      if (createCompaingsThunk.fulfilled.match(response)) {
        openNotification('top', 'Succesfully added new form');
        navigate(-1);
      } else {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-ignore
        handleErrorResponse(response.payload);
      }
    } else {
      const response = await dispatch(updateCompaingsThunk({ id: selectedItem.id, data }));

      if (updateCompaingsThunk.fulfilled.match(response)) {
        openNotification('top', 'Succesfully edited');
      } else {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-ignore
        handleErrorResponse(response.payload);
      }
    }
  }

  return (
    <>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.mainInfo}>
          <h3 className={styles.sectionTitle}>Main info</h3>

          <div className={styles.mainContent}>
            <div className={styles.inputWrapper}>
              <label htmlFor="name" className={styles.label}>Title</label>
              <textarea id="name"
                className={`${styles.input} ${errors.title ? styles.input_error : ''}`}
                {...register("title", { required: true })}
              ></textarea>
            </div>

            <div className={styles.inputWrapper}>
              <label htmlFor="description" className={styles.label}>Description</label>
              <textarea id="description"
                className={`${styles.input} ${errors.description ? styles.input_error : ''}`}
                {...register("description", { required: true })}
              ></textarea>
            </div>

            <div className={styles.inputWrapper}>
              <label htmlFor="start_date" className={styles.label}>Start date</label>
              <input id="start_date"
                className={`${styles.input} ${errors.start_date ? styles.input_error : ''}`}
                {...register("start_date", { required: true })}
                type="date"
                min={format(new Date(), 'yyyy-MM-dd')}
              />
            </div>

            <div className={styles.inputWrapper}>
              <label htmlFor="end_date" className={styles.label}>End date</label>
              <input id="end_date"
                className={`${styles.input} ${errors.end_date ? styles.input_error : ''}`}
                {...register("end_date", { required: true })}
                type="date"
                min={format(new Date(), 'yyyy-MM-dd')}
              />
            </div>

            <div className={styles.inputWrapper}>
              <label htmlFor="proxyDocument" className={styles.label}>Proxy document</label>
              {
                proxyFile ?
                  <div className={styles.proxyWrapper}>
                    <p className={styles.proxyLink}>{proxyFile as string}</p>
                    <button type='button' onClick={handleClearProxyFile} className={styles.proxyClear}>✕</button>
                  </div>
                  :
                  <input id="proxyDocument" type="file" onChange={handleChangeProxyFile} accept=".txt, .doc, .docx, .pdf" className={`${styles.input}`} />
              }

            </div>

          </div>
        </div>

        {questionsFields.map((question, qIndex) => (
          <div className={styles.questions} key={`${question.text}-${qIndex}`}>
            <div key={question.id}>
              <div className={`${styles.inputWrapper} ${styles.questionInput}`}>
                <label htmlFor={`json_data.questions[${qIndex}].text`} className={styles.label}>
                  Question
                </label>
                <textarea
                  id={`json_data.questions[${qIndex}].text`}
                  className={`${styles.input} ${errors.json_data?.questions && errors.json_data.questions[qIndex]?.text ? styles.input_error : ''}`}
                  {
                  // @ts-ignore
                  ...register(`json_data.questions[${qIndex}].text`, { required: true })
                  }
                ></textarea>
              </div>

              <div className={`${styles.inputWrapper} ${styles.responseTypeBlock}`}>
                <p className={styles.label}>
                  Response type
                </p>

                <select id={`json_data.questions[${qIndex}].type`}
                  className={`${styles.input} ${styles.responseTypeSelect}`}
                  {
                  // @ts-ignore
                  ...register(`json_data.questions[${qIndex}].type`, { required: true })
                  }
                  onChange={(e) => handleResponseTypeChange(e, qIndex)}
                >
                  {responseTypes.map((item, i) => (
                    <option key={`${item}-${i}`} value={item.value}>{item.label}</option>
                  ))}
                </select>


              </div>


              {question.choices && question.choices?.length > 0 && (
                <label htmlFor={`json_data.questions[${qIndex}].choises`} className={styles.label}>
                  Answers
                </label>
              )}
              <div className={styles.answers}>
                {(getValues().json_data && !isChoise_predefined(getValues().json_data.questions[qIndex]?.type)) &&
                  getValues().json_data?.questions[qIndex]?.choices?.map((answer, ansIndex) => (
                    <div key={`${answer}-${ansIndex}`} className={styles.answerRow}>
                      <Controller
                        render={({ field }) => (
                          <div className={styles.inputWrapper}>
                            <input
                              {...field}
                              /* @ts-ignore */
                              className={`${styles.input} ${errors.json_data?.questions[qIndex]?.choices[ansIndex] ? styles.input_error : ''}`}
                              type="text"
                              placeholder="Enter answer"
                              disabled={!isRadio(getValues().json_data.questions[qIndex]?.type)}
                              {...register(`json_data.questions[${qIndex}].choices[${ansIndex}]` as any, { required: true })}
                            />
                          </div>
                        )}
                        name={`json_data.questions[${qIndex}].choices[${ansIndex}]` as any}
                        control={control}
                      />
                      {isRadio(getValues().json_data.questions[qIndex]?.type) && (<button
                        className={styles.answerDelBtn}
                        type="button"
                        onClick={() => handleRemoveAnswer(qIndex, ansIndex)}
                      >
                        <TrashIcon className={styles.answerDelBtnIcon} />
                      </button>)}
                    </div>
                  ))}
                {isChoise_predefined(getValues().json_data.questions[qIndex]?.type) && (
                  choicePredefinedList.map(item => (
                    <div className={styles.inputWrapper} key={item}>
                      <input
                        className={`${styles.input}`}
                        value={item}
                        type="text"
                        disabled
                      />
                    </div>
                  ))
                )}
              </div>


              {isRadio(getValues().json_data.questions[qIndex]?.type) && (<button
                type="button"
                onClick={() => handleAddAnswer(qIndex)}
                className={`${styles.formButton} ${styles.addAnswerBtn}`}
              >
                <span>add answer</span>
              </button>
              )}

              <p className={`${styles.formButton} ${styles.circleBtn} ${styles.first}`}>{qIndex + 1}</p>

              <button
                type="button"
                onClick={() => handleRemoveQuestion(qIndex)}
                className={`${styles.formButton} ${styles.circleBtn} ${styles.second}`}
              >
                ✕
              </button>
            </div>
          </div>

        ))}

        <button type='button' className={`${styles.formButton} ${styles.addQuestionBtn}`} onClick={handleAddQuestion}>
          <span>
            +
          </span>
        </button>

        <CvsUploadFile questionsLength={getValues().json_data.questions.length} setQuestions={handleSetQuestionsFromCsv} />

        <button type="submit" className={styles.formButton}>{selectedItem?.id ? 'Edit Voting Campaign' : 'Create Voting Campaign'}</button>
      </form>
      {contextHolder}
    </>
  );
};

export default VotingForm;
