import React, { useState } from "react";

type Chat = {
  id: number;
  title: string;
  lastMessage: string;
  time: string;
  unread: number;
};

type Message = {
  id: number;
  chatId: number;
  fromMe: boolean;
  text: string;
  time: string;
};

type Friend = {
  id: number;
  firstName: string;
  lastName: string;
  status: "online" | "offline";
};

const chatsMock: Chat[] = [
  {
    id: 1,
    title: "Design Team",
    lastMessage: "Ок, давай созвонимся вечером",
    time: "12:45",
    unread: 2
  },
  {
    id: 2,
    title: "Frontend Chat",
    lastMessage: "Я запушил новый layout мессенджера",
    time: "11:20",
    unread: 0
  },
  {
    id: 3,
    title: "Max Support",
    lastMessage: "Чем можем помочь?",
    time: "Вчера",
    unread: 1
  }
];

const messagesMock: Message[] = [
  {
    id: 1,
    chatId: 1,
    fromMe: false,
    text: "Привет! Как продвигается проект?",
    time: "12:30"
  },
  {
    id: 2,
    chatId: 1,
    fromMe: true,
    text: "Все ок, сегодня делаю главную страницу мессенджера 🙂",
    time: "12:32"
  },
  {
    id: 3,
    chatId: 1,
    fromMe: false,
    text: "Круто, жду демо!",
    time: "12:40"
  },
  {
    id: 4,
    chatId: 2,
    fromMe: true,
    text: "Я запушил новый layout, посмотрите",
    time: "11:20"
  }
];

const friendsMock: Friend[] = [
  { id: 1, firstName: "Иван", lastName: "Петров", status: "online" },
  { id: 2, firstName: "Анна", lastName: "Кузнецова", status: "offline" },
  { id: 3, firstName: "Максим", lastName: "Ильин", status: "online" }
];

export const App: React.FC = () => {
  const [selectedChatId, setSelectedChatId] = useState<number>(chatsMock[0].id);
  const [messageInput, setMessageInput] = useState("");
  const [firstName, setFirstName] = useState("Иван");
  const [lastName, setLastName] = useState("Иванов");
  const [gosuslugiConnected, setGosuslugiConnected] = useState(false);
  const [cabinetTab, setCabinetTab] = useState<"profile" | "friends">("profile");

  const selectedChat = chatsMock.find((c) => c.id === selectedChatId)!;
  const chatMessages = messagesMock.filter((m) => m.chatId === selectedChatId);

  const handleSend = () => {
    if (!messageInput.trim()) return;
    // Здесь можно будет интегрировать реальный backend,
    // сейчас просто очищаем инпут для демонстрации UI.
    setMessageInput("");
  };

  return (
    <div className="app-root">
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="app-title">Eugene</div>
          <div className="user-avatar">ME</div>
        </div>

        <div className="search-wrapper">
          <input
            className="search-input"
            placeholder="Поиск по чатам"
          />
        </div>

        <div className="chat-list">
          {chatsMock.map((chat) => (
            <button
              key={chat.id}
              className={
                "chat-list-item" +
                (chat.id === selectedChatId ? " chat-list-item--active" : "")
              }
              onClick={() => setSelectedChatId(chat.id)}
            >
              <div className="chat-item-main">
                <div className="chat-item-title">{chat.title}</div>
                <div className="chat-item-time">{chat.time}</div>
              </div>
              <div className="chat-item-secondary">
                <div className="chat-item-last">{chat.lastMessage}</div>
                {chat.unread > 0 && (
                  <div className="chat-item-unread">{chat.unread}</div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="conversation">
        <div className="conversation-header">
          <div>
            <div className="conversation-title">{selectedChat.title}</div>
            <div className="conversation-subtitle">онлайн</div>
          </div>
          <div className="conversation-actions">
            <button className="icon-button" aria-label="Поиск">
              🔍
            </button>
            <button className="icon-button" aria-label="Настройки">
              ⋮
            </button>
          </div>
        </div>

        <div className="conversation-body">
          {chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={
                "message-row" + (msg.fromMe ? " message-row--me" : "")
              }
            >
              <div className="message-bubble">
                <div className="message-text">{msg.text}</div>
                <div className="message-meta">{msg.time}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="conversation-input">
          <input
            className="message-input"
            placeholder="Напишите сообщение..."
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <button className="send-button" onClick={handleSend}>
            Отправить
          </button>
        </div>
      </div>

      <div className="right-panel">
        <div className="right-panel-header">
          <span>Личный кабинет</span>
          <div className="cabinet-tabs">
            <button
              className={
                "cabinet-tab" +
                (cabinetTab === "profile" ? " cabinet-tab--active" : "")
              }
              onClick={() => setCabinetTab("profile")}
            >
              Профиль
            </button>
            <button
              className={
                "cabinet-tab" +
                (cabinetTab === "friends" ? " cabinet-tab--active" : "")
              }
              onClick={() => setCabinetTab("friends")}
            >
              Друзья
            </button>
          </div>
        </div>

        <div className="right-panel-content">
          {cabinetTab === "profile" && (
            <>
              <div className="profile-avatar">ME</div>
              <div className="profile-name">
                {firstName} {lastName}
              </div>
              <div className="profile-status">В сети</div>

              <div className="profile-section-title">Основные данные</div>
              <div className="profile-form">
                <label className="profile-field">
                  <span className="profile-field-label">Имя</span>
                  <input
                    className="profile-input"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Введите имя"
                  />
                </label>
                <label className="profile-field">
                  <span className="profile-field-label">Фамилия</span>
                  <input
                    className="profile-input"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Введите фамилию"
                  />
                </label>
              </div>

              <div className="profile-section-title">Госуслуги</div>
              <div className="gosuslugi-block">
                <div className="gosuslugi-info">
                  <span className="gosuslugi-title">Подключение Госуслуг</span>
                  <span className="gosuslugi-status">
                    {gosuslugiConnected
                      ? "Аккаунт Госуслуг подключен"
                      : "Аккаунт ещё не подключён"}
                  </span>
                </div>
                <button
                  className={
                    "gosuslugi-button" +
                    (gosuslugiConnected ? " gosuslugi-button--connected" : "")
                  }
                  onClick={() => setGosuslugiConnected((prev) => !prev)}
                >
                  {gosuslugiConnected ? "Отключить" : "Подключить Госуслуги"}
                </button>
              </div>
            </>
          )}

          {cabinetTab === "friends" && (
            <div className="friends-tab">
              <div className="profile-section-title">Друзья</div>
              <div className="friends-list">
                {friendsMock.map((friend) => (
                  <div key={friend.id} className="friend-row">
                    <div className="friend-avatar">
                      {friend.firstName[0]}
                      {friend.lastName[0]}
                    </div>
                    <div className="friend-main">
                      <div className="friend-name">
                        {friend.firstName} {friend.lastName}
                      </div>
                      <div className="friend-status">
                        {friend.status === "online" ? "Онлайн" : "Оффлайн"}
                      </div>
                    </div>
                    <button className="friend-action">Открыть чат</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


