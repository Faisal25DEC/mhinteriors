import { useCallback } from 'react';
import { motion } from 'framer-motion';
import Close from 'assets/Icons/Global/Close';

const Modal = ({
  isOpen,
  onClose,
  onSubmit,
  title,
  body,
  actionLabel,
  footer,
  disabled,
  customZIndex,
}) => {
  const modalVariants = {
    initial: {
      y: 10,
      opacity: 0.5,
    },
    animate: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.1,
        ease: 'easeIn',
      },
    },
  };
  const handleClose = () => {
    console.log('onClsoe');

    onClose();
  };

  const handleSubmit = useCallback(() => {
    if (disabled) {
      return;
    }

    onSubmit();
  }, [onSubmit, disabled]);

  if (!isOpen) {
    return null;
  }

  console.log(body);
  return (
    <>
      <div
        style={{ zIndex: customZIndex || '99999999' }}
        className="

           fixed
           top-[50%]
           left-[50%] translate-x-[-50%] translate-y-[-50%]
           flex flex-col

          "
      >
        {body}
      </div>
      <div
        className="fixed z-[9999999] h-[100vh] w-[100vw] top-0 left-0 bg-neutral-700 opacity-70"
        onClick={handleClose}
      />
    </>
  );
};

export default Modal;
