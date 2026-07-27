import { useRef, useState } from "react";
import "./App.css";

const SyncScroll = () => {
  const scrollRef1 = useRef(null);
  const scrollRef2 = useRef(null);
  // Флаг, чтобы избежать бесконечного цикла
  const isSyncing = useRef(false);

  const handleScroll = (sourceRef, targetRef) => {
    // Если скролл вызван программно (нашим кодом), игнорируем
    if (isSyncing.current) return;

    // Включаем флаг
    isSyncing.current = true;

    // Синхронизируем позицию
    targetRef.current.scrollTop = sourceRef.current.scrollTop;

    // Выключаем флаг в следующем кадре анимации
    // (нужен requestAnimationFrame, иначе цикл всё равно словим)
    requestAnimationFrame(() => {
      isSyncing.current = false;
    });
  };

  const boxStyle = {
    width: "200px",
    height: "300px",
    overflowY: "scroll",
    border: "1px solid black",
    marginRight: "10px",
  };

  const content = Array.from({ length: 50 }, (_, i) => (
    <p key={i}>Строка {i}</p>
  ));

  return (
    <div style={{ display: "flex" }}>
      <div
        style={boxStyle}
        ref={scrollRef1}
        onScroll={() => handleScroll(scrollRef1, scrollRef2)}
      >
        {content}
      </div>

      <div
        style={boxStyle}
        ref={scrollRef2}
        onScroll={() => handleScroll(scrollRef2, scrollRef1)}
      >
        {content}
      </div>
    </div>
  );
};

function App() {
  return (
    <>
      <SyncScroll></SyncScroll>
    </>
  );
}

export default App;
