import './style.css'

// Types
interface Message {
  text: string;
  sender: 'user' | 'hamster';
  timestamp: number;
}

// Hamster Brain - The "AI" Logic
class HamsterBrain {
  private mood: 'happy' | 'hungry' | 'sleepy' | 'playful' = 'happy';
  
  private responses = {
    greetings: ['きゅ！', 'きゅきゅっ！(こんにちは！)', 'ぷいぷい！'],
    food: ['ひまわりの種...ほしいな...', 'もぐもぐ...', 'きゅ〜（おなかすいた）'],
    play: ['回し車で走るよ！', 'とことこ...', 'かじかじ...'],
    sleepy: ['すぴー...', 'むにゃむにゃ...', '（丸まっている）'],
    unknown: ['きゅ？', 'ぷい？', '（首をかしげている）', 'きゅるる？']
  };

  constructor() {
    this.randomizeMood();
  }

  private randomizeMood() {
    const moods: ('happy' | 'hungry' | 'sleepy' | 'playful')[] = ['happy', 'hungry', 'sleepy', 'playful'];
    this.mood = moods[Math.floor(Math.random() * moods.length)];
  }

  public processMessage(input: string): string {
    const lowerInput = input.toLowerCase();
    
    // Simulate processing delay and mood change
    if (Math.random() > 0.7) this.randomizeMood();

    // Simple keyword matching
    if (lowerInput.includes('こんにちは') || lowerInput.includes('hello')) {
      return this.getRandomResponse('greetings');
    }
    
    if (lowerInput.includes('ご飯') || lowerInput.includes('種') || lowerInput.includes('お腹') || lowerInput.includes('food')) {
      this.mood = 'hungry';
      return this.getRandomResponse('food');
    }

    if (lowerInput.includes('遊') || lowerInput.includes('play') || lowerInput.includes('走')) {
      this.mood = 'playful';
      return this.getRandomResponse('play');
    }

    if (lowerInput.includes('眠') || lowerInput.includes('寝') || lowerInput.includes('sleep')) {
      this.mood = 'sleepy';
      return this.getRandomResponse('sleepy');
    }

    // Mood based response for generic inputs
    if (this.mood === 'hungry') return 'きゅ〜...（お腹がなった）';
    if (this.mood === 'sleepy') return 'ふあぁ...きゅ...';

    return this.getRandomResponse('unknown');
  }

  private getRandomResponse(category: keyof typeof this.responses): string {
    const list = this.responses[category];
    return list[Math.floor(Math.random() * list.length)];
  }
}

// Chat Controller - UI Logic
class ChatController {
  private messageList: HTMLElement;
  private input: HTMLInputElement;
  private sendBtn: HTMLButtonElement;
  private brain: HamsterBrain;
  private isTyping: boolean = false;

  constructor() {
    this.messageList = document.getElementById('message-list')!;
    this.input = document.getElementById('message-input')! as HTMLInputElement;
    this.sendBtn = document.getElementById('send-btn')! as HTMLButtonElement;
    this.brain = new HamsterBrain();

    this.initEventListeners();
  }

  private initEventListeners() {
    this.sendBtn.addEventListener('click', () => this.sendMessage());
    this.input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.sendMessage();
    });
  }

  private sendMessage() {
    const text = this.input.value.trim();
    if (!text || this.isTyping) return;

    // Add User Message
    this.addMessage(text, 'user');
    this.input.value = '';
    this.scrollToBottom();

    // Trigger Hamster Response
    this.isTyping = true;
    this.showTypingIndicator();

    // Simulate network/thinking delay (random between 500ms and 1500ms)
    const delay = 500 + Math.random() * 1000;
    
    setTimeout(() => {
      const response = this.brain.processMessage(text);
      this.removeTypingIndicator();
      this.addMessage(response, 'hamster');
      this.scrollToBottom();
      this.isTyping = false;
    }, delay);
  }

  private addMessage(text: string, sender: 'user' | 'hamster') {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}`;
    msgDiv.textContent = text;
    this.messageList.appendChild(msgDiv);
  }

  private showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message hamster typing-indicator';
    typingDiv.id = 'typing-indicator';
    typingDiv.textContent = '...';
    this.messageList.appendChild(typingDiv);
    this.scrollToBottom();
  }

  private removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) indicator.remove();
  }

  private scrollToBottom() {
    this.messageList.scrollTop = this.messageList.scrollHeight;
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  new ChatController();
});
