import React, {createContext, useContext} from "react";

export const FormContext = createContext({
    formData: {},
    step: 1,
    updateForm: (key, value) => {},
    nextStep: () => {},
    prevStep: () => {}
})

export const FormProvider = FormContext.Provider;

export default function useForm() {
    return useContext(FormContext);
}