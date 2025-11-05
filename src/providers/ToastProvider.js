import React, { useEffect } from 'react'

export const ToastContext = React.createContext()

function ToastProvider({ children }) {
    const [toasts, setToasts] = React.useState([])

    function createToast(message, variant) {
        var nextToasts = [
            ...toasts,
            {
                key: crypto.randomUUID(),
                message: message,
                variant: variant
            }
        ]
        setToasts(nextToasts)
    }

    function dismissToast(key){
        const nextToasts = toasts.filter((toast)=>{
            return toast.key !== key
        } )
        setToasts(nextToasts)
    }

    const handleEscape = React.useCallback(()=>{
        setToasts([]);
    },[])
    useEscapeKey(handleEscape,setToasts);

    return (
        <ToastContext.Provider value={{ toasts, createToast, dismissToast }}>
            {children}
        </ToastContext.Provider>
    )
}

function useEscapeKey(callback,setToasts){
    React.useEffect(()=>{
        function handleKeyDown(event){
            if(event.code === 'Escape'){
                setToasts([]);
            }
        }

        window.addEventListener('keydown',handleKeyDown);

        return ()=>{
            window.removeEventListener('keydown',handleKeyDown);
        };
    },[callback,setToasts]);
}

export default ToastProvider