// Base de datos inicial de preguntas y respuestas
const defaultQuestions = [
    {
        id: 1,
        question: "¿Cada cuánto tiempo debo rotar mis neumáticos?",
        answer: "Se recomienda rotar los neumáticos cada 8,000 a 10,000 kilómetros. Esto ayuda a que se desgasten de manera uniforme y prolonga su vida útil. La rotación debe seguir el patrón recomendado por el fabricante de tu vehículo.",
        category: "mantenimiento",
        keywords: "rotación, kilometraje, desgaste, uniforme, vida útil"
    },
    {
        id: 2,
        question: "¿Cuál es la presión correcta para mis neumáticos?",
        answer: "La presión adecuada varía según el vehículo. Generalmente está entre 30-35 PSI (libras por pulgada cuadrada). Puedes encontrar la presión recomendada en el manual del propietario, en una etiqueta en el marco de la puerta del conductor o en la tapa del tanque de combustible.",
        category: "mantenimiento",
        keywords: "presión, PSI, inflado, manual, puerta"
    },
    {
        id: 3,
        question: "¿Qué neumáticos son mejores para la lluvia?",
        answer: "Los neumáticos de alto rendimiento en mojado suelen tener canales de drenaje profundos y compuestos de goma especiales. Marcas como Michelin, Bridgestone y Goodyear ofrecen excelentes opciones. Busca neumáticos con la etiqueta 'M+S' (barro y nieve) o con el símbolo de una montaña con un copo de nieve para mayor tracción.",
        category: "seguridad",
        keywords: "lluvia, mojado, drenaje, M+S, tracción"
    },
    {
        id: 4,
        question: "¿Cómo sé si mis neumáticos están desgastados?",
        answer: "Revisa los indicadores de desgaste (TWI) en los surcos del neumático. Si están al mismo nivel que la banda de rodadura, es hora de cambiarlos. También puedes usar el 'test de la moneda': inserta una moneda en el surco; si ves mucho espacio, el neumático está desgastado.",
        category: "seguridad",
        keywords: "desgaste, TWI, banda de rodadura, test moneda, surcos"
    },
    {
        id: 5,
        question: "¿Cuánto cuesta un juego de neumáticos nuevos?",
        answer: "El precio varía según la marca, tamaño y tipo. Un juego de 4 neumáticos económicos puede costar desde $200 dólares, mientras que neumáticos premium para SUV o deportivos pueden superar los $800. En MCneumaticos tenemos opciones para todos los presupuestos.",
        category: "precios",
        keywords: "precio, costo, económico, premium, presupuesto"
    },
    {
        id: 6,
        question: "¿Qué significa el código de velocidad en los neumáticos?",
        answer: "El código de velocidad (letra al final del tamaño del neumático) indica la velocidad máxima que puede soportar. Por ejemplo: 'H' = 210 km/h, 'V' = 240 km/h, 'W' = 270 km/h. Siempre usa neumáticos con código igual o superior al recomendado por el fabricante.",
        category: "medidas",
        keywords: "código velocidad, H, V, W, máximo"
    },
    {
        id: 7,
        question: "¿Puedo mezclar marcas de neumáticos en mi vehículo?",
        answer: "No es recomendable. Lo ideal es usar la misma marca, modelo y desgaste en los 4 neumáticos, especialmente en el mismo eje. Mezclar neumáticos puede afectar la tracción, el manejo y la seguridad del vehículo.",
        category: "seguridad",
        keywords: "mezclar, marcas, mismo eje, tracción, seguridad"
    },
    {
        id: 8,
        question: "¿Qué son los neumáticos run-flat?",
        answer: "Los neumáticos run-flat tienen paredes laterales reforzadas que permiten seguir conduciendo (a velocidad reducida) incluso después de un pinchazo. Esto elimina la necesidad de una rueda de repuesto inmediata, pero suelen ser más caros y ofrecer una conducción más firme.",
        category: "general",
        keywords: "run-flat, pinchazo, seguir conduciendo, sin repuesto"
    },
    {
        id: 9,
        question: "¿Necesito alinear las ruedas después de cambiar neumáticos?",
        answer: "Sí, es altamente recomendable. La alineación asegura que las ruedas estén paralelas y perpendiculares al suelo, lo que prolonga la vida de los neumáticos y mejora el manejo y la seguridad. También deberías balancear los neumáticos nuevos.",
        category: "mantenimiento",
        keywords: "alineación, balanceo, paralelo, perpendicular, manejo"
    },
    {
        id: 10,
        question: "¿Cuánto tiempo duran los neumáticos sin usar?",
        answer: "Los neumáticos tienen una vida útil de aproximadamente 6 años desde su fecha de fabricación, incluso sin usar. Después de 10 años, se recomienda reemplazarlos independientemente del desgaste. La fecha de fabricación está en el costado del neumático (semana y año, ej: 2319 = semana 23 de 2019).",
        category: "general",
        keywords: "caducidad, fecha fabricación, vida útil, años, reemplazar"
    },
    {
        id: 11,
        question: "¿Qué neumático es mejor para un SUV?",
        answer: "Para SUVs, recomendamos neumáticos todo terreno si realizas viajes por caminos irregulares, o neumáticos de carretera si principalmente conduces en ciudad o autopista. Marcas como Pirelli, Continental y Yokohama tienen excelentes opciones para SUVs.",
        category: "medidas",
        keywords: "SUV, todo terreno, carretera, Pirelli, Continental"
    },
    {
        id: 12,
        question: "¿Es necesario cambiar las válvulas al poner neumáticos nuevos?",
        answer: "Sí, es recomendable cambiar las válvulas cada vez que montas neumáticos nuevos. Las válvulas viejas pueden deteriorarse y causar pérdida de presión. Las válvulas TPMS (sistema de monitoreo de presión) son más costosas pero esenciales si tu vehículo tiene este sistema.",
        category: "mantenimiento",
        keywords: "válvulas, TPMS, presión, montaje, cambiar"
    },
    {
        id: 13,
        question: "¿Qué diferencia hay entre neumáticos de verano e invierno?",
        answer: "Los neumáticos de verano tienen compuestos que funcionan mejor en temperaturas cálidas, mientras que los de invierno están diseñados para temperaturas bajo 7°C, con compuestos más blandos y laminillas para hielo y nieve. Los neumáticos 'all-season' son un compromiso para climas moderados.",
        category: "general",
        keywords: "verano, invierno, all-season, temperatura, laminillas"
    },
    {
        id: 14,
        question: "¿Puedo poner neumáticos más anchos en mi coche?",
        answer: "Sí, pero con limitaciones. Debes verificar que no rocen con la carrocería y que el diámetro total sea similar al original. Un cambio moderado (10-20mm más ancho) suele ser seguro, pero para cambios mayores consulta con un especialista en MCneumaticos.",
        category: "medidas",
        keywords: "ancho, diámetro, rozar, carrocería, especialista"
    },
    {
        id: 15,
        question: "¿Por qué vibra el volante a alta velocidad?",
        answer: "Normalmente indica desbalanceo de los neumáticos. Otras causas pueden ser: neumáticos desgastados irregularmente, problemas en los amortiguadores o componentes de la dirección dañados. Te recomendamos visitar MCneumaticos para un diagnóstico preciso.",
        category: "seguridad",
        keywords: "vibración, volante, desbalanceo, amortiguadores, dirección"
    },
    {
        id: 16,
        question: "¿Qué garantía tienen los neumáticos?",
        answer: "La garantía varía por marca. Generalmente cubre defectos de fabricación por 4-6 años. Algunas marcas ofrecen garantías de kilometraje (ej: 80,000 km). En MCneumaticos, todos nuestros neumáticos incluyen garantía del fabricante más nuestro servicio de garantía adicional.",
        category: "precios",
        keywords: "garantía, defectos, fabricación, kilometraje, adicional"
    },
    {
        id: 17,
        question: "¿Cómo almacenar neumáticos fuera de temporada?",
        answer: "Límpialos, sécalos y guárdalos en un lugar fresco, seco y oscuro, preferiblemente verticales o colgados. No los apiles horizontalmente por largos periodos. Evita contacto con productos químicos, ozono o luz solar directa.",
        category: "mantenimiento",
        keywords: "almacenar, temporada, limpios, secos, vertical"
    },
    {
        id: 18,
        question: "¿Qué es el etiquetado europeo de neumáticos?",
        answer: "Es un sistema que califica neumáticos en tres categorías: eficiencia de combustible (de A a E), adherencia en mojado (de A a F) y ruido exterior (en decibelios). Los neumáticos 'A' son los más eficientes y seguros.",
        category: "general",
        keywords: "etiquetado europeo, eficiencia, adherencia, ruido, calificación"
    },
    {
        id: 19,
        question: "¿Los neumáticos afectan el consumo de combustible?",
        answer: "Sí, significativamente. Los neumáticos con baja resistencia a la rodadura pueden mejorar el consumo hasta un 7%. Busca neumáticos con calificación 'A' en eficiencia de combustible en el etiquetado europeo para ahorrar dinero en gasolina.",
        category: "precios",
        keywords: "consumo, combustible, resistencia rodadura, eficiencia, ahorro"
    },
    {
        id: 20,
        question: "¿Cuándo debo cambiar mis neumáticos de invierno?",
        answer: "Debes cambiar a neumáticos de invierno cuando las temperaturas bajen consistentemente bajo 7°C. En primavera, cuando las temperaturas suban constantemente sobre 7°C, cambia de vuelta a neumáticos de verano o all-season para un mejor rendimiento y durabilidad.",
        category: "mantenimiento",
        keywords: "cambiar, invierno, temperatura, 7 grados, primavera"
    }
];

// Sistema de sesión y almacenamiento
class ChatbotSystem {
    constructor() {
        this.questions = [];
        this.currentUserId = null;
        this.userSession = null;
        this.currentEditId = null;
        this.isAdminPage = window.location.pathname.includes('admin.html');
        this.isChatPage = window.location.pathname.includes('chat.html');
        this.init();
    }
    
    init() {
        this.loadQuestions();
        this.setupUserSession();
        
        if (this.isAdminPage) {
            this.initAdminPage();
        } else if (this.isChatPage) {
            this.initChatPage();
        } else {
            this.initHomePage();
        }
    }
    
    // Cargar preguntas desde localStorage
    loadQuestions() {
        const stored = localStorage.getItem('mcneumaticos_questions');
        if (stored && JSON.parse(stored).length > 0) {
            this.questions = JSON.parse(stored);
        } else {
            this.questions = [...defaultQuestions];
            this.saveQuestions();
        }
    }
    
    // Guardar preguntas en localStorage
    saveQuestions() {
        localStorage.setItem('mcneumaticos_questions', JSON.stringify(this.questions));
    }
    
    // Configurar sesión de usuario
    setupUserSession() {
        let userId = localStorage.getItem('mcneumaticos_user_id');
        if (!userId) {
            userId = 'USER_' + Math.floor(1000 + Math.random() * 9000);
            localStorage.setItem('mcneumaticos_user_id', userId);
        }
        
        this.currentUserId = userId;
        
        // Cargar o crear sesión
        let session = localStorage.getItem(`mcneumaticos_session_${userId}`);
        if (session) {
            this.userSession = JSON.parse(session);
        } else {
            this.userSession = {
                userId: userId,
                startTime: new Date().toISOString(),
                chatHistory: [],
                preferences: {}
            };
            this.saveUserSession();
        }
    }
    
    // Guardar sesión de usuario
    saveUserSession() {
        localStorage.setItem(`mcneumaticos_session_${this.currentUserId}`, JSON.stringify(this.userSession));
    }
    
    // Agregar mensaje al historial
    addMessageToHistory(sender, message) {
        this.userSession.chatHistory.push({
            sender,
            message,
            timestamp: new Date().toISOString()
        });
        this.saveUserSession();
    }
    
    // Buscar respuesta para una pregunta
    findAnswer(userQuestion) {
        const questionLower = userQuestion.toLowerCase();
        
        // Buscar coincidencia exacta o por palabras clave
        for (const q of this.questions) {
            const questionWords = q.question.toLowerCase().split(' ');
            const keywordWords = q.keywords ? q.keywords.toLowerCase().split(', ') : [];
            const allWords = [...questionWords, ...keywordWords];
            
            // Verificar si alguna palabra clave está en la pregunta
            for (const word of allWords) {
                if (word.length > 3 && questionLower.includes(word)) {
                    return q.answer;
                }
            }
            
            // Coincidencia más simple
            if (questionLower.includes(q.question.toLowerCase().substring(0, 15))) {
                return q.answer;
            }
        }
        
        // Respuesta por defecto si no encuentra coincidencia
        return "Lo siento, no tengo información específica sobre eso. Puedo ayudarte con preguntas sobre neumáticos: mantenimiento, precios, marcas, medidas y seguridad. ¿Podrías reformular tu pregunta o consultar otra cosa?";
    }
    
    // Inicializar página de inicio
    initHomePage() {
        // Solo agregar interactividad básica si es necesario
        console.log("Página de inicio cargada");
    }
    
    // Inicializar página del chat
    initChatPage() {
        // Cargar historial si existe
        this.loadChatHistory();
        
        // Configurar eventos
        document.getElementById('send-btn').addEventListener('click', () => this.sendMessage());
        document.getElementById('user-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        
        document.getElementById('clear-chat').addEventListener('click', () => this.clearChat());
        document.getElementById('toggle-theme').addEventListener('click', () => this.toggleTheme());
        document.getElementById('user-info').addEventListener('click', () => this.showUserInfo());
        document.getElementById('voice-btn').addEventListener('click', () => this.toggleVoice());
        document.getElementById('suggestions-btn').addEventListener('click', () => this.toggleSuggestions());
        
        document.querySelector('.close-modal').addEventListener('click', () => {
            document.getElementById('user-modal').classList.remove('active');
        });
        
        document.getElementById('export-chat').addEventListener('click', () => this.exportChat());
        
        // Cargar sugerencias
        this.loadSuggestions();
        
        // Configurar preguntas rápidas
        document.querySelectorAll('.quick-question').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const question = e.target.textContent;
                document.getElementById('user-input').value = question;
                this.sendMessage();
            });
        });
        
        // Cerrar modal al hacer clic fuera
        document.getElementById('user-modal').addEventListener('click', (e) => {
            if (e.target.id === 'user-modal') {
                e.target.classList.remove('active');
            }
        });
        
        // Actualizar información de usuario en modal
        document.getElementById('user-id').textContent = this.currentUserId.substring(5);
        document.getElementById('session-start').textContent = new Date(this.userSession.startTime).toLocaleDateString('es-ES');
    }
    
    // Inicializar página de administración
    initAdminPage() {
        // Cargar lista de preguntas
        this.renderQuestionsList();
        
        // Configurar eventos
        document.getElementById('question-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveQuestion();
        });
        
        document.getElementById('cancel-edit').addEventListener('click', () => {
            this.cancelEdit();
        });
        
        document.getElementById('load-default').addEventListener('click', () => {
            this.loadDefaultQuestions();
        });
        
        document.getElementById('search-questions').addEventListener('input', (e) => {
            this.filterQuestions(e.target.value);
        });
        
        document.getElementById('logout-admin').addEventListener('click', () => {
            window.location.href = 'index.html';
        });
        
        // Configurar menú lateral
        document.querySelectorAll('.sidebar-menu li').forEach(item => {
            item.addEventListener('click', (e) => {
                const tabId = e.currentTarget.getAttribute('data-tab');
                this.switchTab(tabId);
                
                // Actualizar clase activa
                document.querySelectorAll('.sidebar-menu li').forEach(li => li.classList.remove('active'));
                e.currentTarget.classList.add('active');
            });
        });
        
        // Actualizar estadísticas
        this.updateStats();
    }
    
    // Métodos para la página del chat
    sendMessage() {
        const input = document.getElementById('user-input');
        const userMessage = input.value.trim();
        
        if (!userMessage) return;
        
        // Mostrar mensaje del usuario
        this.displayMessage('user', userMessage);
        
        // Agregar al historial
        this.addMessageToHistory('user', userMessage);
        
        // Limpiar input
        input.value = '';
        
        // Simular tiempo de procesamiento
        setTimeout(() => {
            const botResponse = this.findAnswer(userMessage);
            this.displayMessage('bot', botResponse);
            this.addMessageToHistory('bot', botResponse);
            
            // Hacer scroll al final
            const chatMessages = document.getElementById('chat-messages');
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 500);
    }
    
    displayMessage(sender, text) {
        const chatMessages = document.getElementById('chat-messages');
        
        // Crear elemento de mensaje
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        
        const avatar = document.createElement('div');
        avatar.className = 'avatar';
        
        const avatarIcon = document.createElement('i');
        avatarIcon.className = sender === 'bot' ? 'fas fa-tire' : 'fas fa-user';
        avatar.appendChild(avatarIcon);
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        if (sender === 'bot') {
            const botName = document.createElement('h4');
            botName.textContent = 'MCneumaticos Bot';
            messageContent.appendChild(botName);
        }
        
        const messageText = document.createElement('p');
        messageText.textContent = text;
        messageContent.appendChild(messageText);
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(messageContent);
        
        // Agregar al contenedor
        chatMessages.appendChild(messageDiv);
        
        // Hacer scroll al final
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    loadChatHistory() {
        const chatMessages = document.getElementById('chat-messages');
        
        // Si hay historial previo, limpiar el mensaje de bienvenida
        if (this.userSession.chatHistory.length > 0) {
            const welcomeMessage = document.querySelector('.welcome-message');
            if (welcomeMessage) {
                welcomeMessage.style.display = 'none';
            }
            
            // Mostrar historial
            this.userSession.chatHistory.forEach(msg => {
                this.displayMessage(msg.sender, msg.message);
            });
        }
    }
    
    clearChat() {
        if (confirm('¿Estás seguro de que quieres limpiar toda la conversación?')) {
            // Limpiar historial en la sesión
            this.userSession.chatHistory = [];
            this.saveUserSession();
            
            // Limpiar interfaz
            const chatMessages = document.getElementById('chat-messages');
            chatMessages.innerHTML = '';
            
            // Mostrar mensaje de bienvenida de nuevo
            const welcomeHTML = `
                <div class="welcome-message">
                    <div class="message bot">
                        <div class="avatar">
                            <i class="fas fa-tire"></i>
                        </div>
                        <div class="message-content">
                            <h4>MCneumaticos Bot</h4>
                            <p>¡Hola de nuevo! He limpiado nuestro historial de conversación. ¿En qué puedo ayudarte ahora?</p>
                            <div class="quick-questions">
                                <p>Puedes preguntarme cosas como:</p>
                                <button class="quick-question">¿Cuál es la presión correcta para mis neumáticos?</button>
                                <button class="quick-question">¿Cada cuánto debo rotar los neumáticos?</button>
                                <button class="quick-question">¿Qué neumático recomiendan para un SUV?</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            chatMessages.innerHTML = welcomeHTML;
            
            // Reconfigurar eventos de preguntas rápidas
            document.querySelectorAll('.quick-question').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const question = e.target.textContent;
                    document.getElementById('user-input').value = question;
                    this.sendMessage();
                });
            });
        }
    }
    
    toggleTheme() {
        document.body.classList.toggle('dark-theme');
        const themeBtn = document.getElementById('toggle-theme');
        const icon = themeBtn.querySelector('i');
        
        if (document.body.classList.contains('dark-theme')) {
            icon.className = 'fas fa-sun';
            document.body.style.backgroundColor = '#1a1a1a';
            document.body.style.color = '#f0f0f0';
        } else {
            icon.className = 'fas fa-moon';
            document.body.style.backgroundColor = '';
            document.body.style.color = '';
        }
    }
    
    showUserInfo() {
        document.getElementById('user-modal').classList.add('active');
    }
    
    toggleVoice() {
        alert('La funcionalidad de voz estará disponible próximamente.');
    }
    
    toggleSuggestions() {
        const suggestions = document.getElementById('suggestions-container');
        suggestions.style.display = suggestions.style.display === 'none' ? 'block' : 'none';
    }
    
    loadSuggestions() {
        const suggestionsGrid = document.getElementById('suggestions-grid');
        
        // Seleccionar 6 preguntas aleatorias
        const randomQuestions = [...this.questions]
            .sort(() => 0.5 - Math.random())
            .slice(0, 6);
        
        suggestionsGrid.innerHTML = randomQuestions.map(q => 
            `<div class="suggestion-item" data-question="${q.question}">${q.question}</div>`
        ).join('');
        
        // Agregar eventos a las sugerencias
        document.querySelectorAll('.suggestion-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const question = e.currentTarget.getAttribute('data-question');
                document.getElementById('user-input').value = question;
                this.sendMessage();
            });
        });
    }
    
    exportChat() {
        const chatContent = this.userSession.chatHistory.map(msg => 
            `${msg.sender === 'user' ? 'Tú' : 'Bot'}: ${msg.message}`
        ).join('\n\n');
        
        const blob = new Blob([`Chat MCneumaticos - ${new Date().toLocaleDateString()}\n\n${chatContent}`], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `chat-mcneumaticos-${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        alert('Conversación exportada correctamente.');
    }
    
    // Métodos para la página de administración
    renderQuestionsList(filter = '') {
        const questionsList = document.getElementById('questions-list');
        const filteredQuestions = filter ? 
            this.questions.filter(q => 
                q.question.toLowerCase().includes(filter.toLowerCase()) ||
                q.answer.toLowerCase().includes(filter.toLowerCase()) ||
                (q.keywords && q.keywords.toLowerCase().includes(filter.toLowerCase()))
            ) : 
            this.questions;
        
        questionsList.innerHTML = filteredQuestions.map(q => `
            <div class="question-item" data-id="${q.id}">
                <div class="question-header">
                    <div class="question-text">${q.question}</div>
                    <div class="question-actions">
                        <button class="action-btn-small edit" title="Editar">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn-small delete" title="Eliminar">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>
                </div>
                <div class="question-meta">
                    <span class="category-badge">${q.category}</span>
                    <span><i class="far fa-calendar"></i> ID: ${q.id}</span>
                    <span><i class="fas fa-key"></i> Palabras clave: ${q.keywords || 'Ninguna'}</span>
                </div>
                <div class="answer-preview">${q.answer.substring(0, 150)}${q.answer.length > 150 ? '...' : ''}</div>
            </div>
        `).join('');
        
        // Actualizar contador
        document.getElementById('total-questions').textContent = this.questions.length;
        
        // Agregar eventos a los botones
        document.querySelectorAll('.question-item .edit').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const questionId = parseInt(e.closest('.question-item').getAttribute('data-id'));
                this.editQuestion(questionId);
            });
        });
        
        document.querySelectorAll('.question-item .delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const questionId = parseInt(e.closest('.question-item').getAttribute('data-id'));
                this.deleteQuestion(questionId);
            });
        });
    }
    
    saveQuestion() {
        const questionText = document.getElementById('question-text').value.trim();
        const category = document.getElementById('question-category').value;
        const answerText = document.getElementById('answer-text').value.trim();
        const keywords = document.getElementById('keywords').value.trim();
        
        if (!questionText || !category || !answerText) {
            alert('Por favor, completa todos los campos obligatorios.');
            return;
        }
        
        if (this.currentEditId) {
            // Editar pregunta existente
            const index = this.questions.findIndex(q => q.id === this.currentEditId);
            if (index !== -1) {
                this.questions[index] = {
                    ...this.questions[index],
                    question: questionText,
                    category,
                    answer: answerText,
                    keywords
                };
            }
            
            // Restablecer modo edición
            this.cancelEdit();
        } else {
            // Agregar nueva pregunta
            const newId = this.questions.length > 0 ? Math.max(...this.questions.map(q => q.id)) + 1 : 1;
            this.questions.push({
                id: newId,
                question: questionText,
                answer: answerText,
                category,
                keywords
            });
        }
        
        // Guardar y actualizar
        this.saveQuestions();
        this.renderQuestionsList();
        
        // Limpiar formulario
        document.getElementById('question-form').reset();
        
        // Mostrar mensaje de éxito
        alert(this.currentEditId ? 'Pregunta actualizada correctamente.' : 'Pregunta agregada correctamente.');
    }
    
    editQuestion(id) {
        const question = this.questions.find(q => q.id === id);
        if (!question) return;
        
        // Rellenar formulario
        document.getElementById('question-text').value = question.question;
        document.getElementById('question-category').value = question.category;
        document.getElementById('answer-text').value = question.answer;
        document.getElementById('keywords').value = question.keywords || '';
        
        // Cambiar a modo edición
        this.currentEditId = id;
        document.getElementById('form-title').textContent = 'Editar Pregunta';
        document.getElementById('save-question').innerHTML = '<i class="fas fa-save"></i> Actualizar Pregunta';
        document.getElementById('cancel-edit').style.display = 'inline-flex';
        
        // Hacer scroll al formulario
        document.getElementById('question-text').focus();
    }
    
    cancelEdit() {
        this.currentEditId = null;
        document.getElementById('form-title').textContent = 'Agregar Nueva Pregunta';
        document.getElementById('save-question').innerHTML = '<i class="fas fa-save"></i> Guardar Pregunta';
        document.getElementById('cancel-edit').style.display = 'none';
        document.getElementById('question-form').reset();
    }
    
    deleteQuestion(id) {
        if (confirm('¿Estás seguro de que quieres eliminar esta pregunta?')) {
            this.questions = this.questions.filter(q => q.id !== id);
            this.saveQuestions();
            this.renderQuestionsList();
            alert('Pregunta eliminada correctamente.');
        }
    }
    
    loadDefaultQuestions() {
        if (confirm('¿Estás seguro? Esto reemplazará todas las preguntas actuales por las preguntas por defecto.')) {
            this.questions = [...defaultQuestions];
            this.saveQuestions();
            this.renderQuestionsList();
            alert('Preguntas por defecto cargadas correctamente.');
        }
    }
    
    filterQuestions(searchTerm) {
        this.renderQuestionsList(searchTerm);
    }
    
    switchTab(tabId) {
        // Ocultar todas las pestañas
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });
        
        // Mostrar la pestaña seleccionada
        document.getElementById(tabId).classList.add('active');
    }
    
    updateStats() {
        // Simular datos para el panel de estadísticas
        document.getElementById('active-users').textContent = Math.floor(100 + Math.random() * 200);
        document.getElementById('today-queries').textContent = Math.floor(50 + Math.random() * 100);
        document.getElementById('last-update').textContent = new Date().toLocaleDateString('es-ES');
    }
}

// Inicializar el sistema cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    window.chatbotSystem = new ChatbotSystem();
});