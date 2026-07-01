// ============================================================
// WHATSAPP SERVICE
// Envío de mensajes vía Kapso (API oficial y Legacy).
// ============================================================

import axios from 'axios';
import dotenv from 'dotenv';
import logger from '../utils/logger.js';

dotenv.config();

const KAPSO_API_KEY = process.env.KAPSO_API_KEY;

/**
 * Envía un mensaje de WhatsApp al destinatario a través de Kapso.
 *
 * @param {string} to              - Número destino
 * @param {string} text            - Texto del mensaje
 * @param {string} phoneNumberId   - ID del número de teléfono (opcional)
 */
export async function sendWhatsAppMessage(to, text, phoneNumberId) {
    const activePhoneId = phoneNumberId || process.env.DEFAULT_PHONE_NUMBER_ID;

    try {
        if (activePhoneId) {
            // ── Enviar vía Kapso con API oficial de WhatsApp ──
            const url = `https://api.kapso.ai/meta/whatsapp/v24.0/${activePhoneId}/messages`;
            const payload = {
                messaging_product: "whatsapp",
                recipient_type: "individual",
                to: to,
                type: "text",
                text: { body: text },
            };

            await axios.post(url, payload, {
                headers: {
                    'X-API-Key': KAPSO_API_KEY,
                    'Content-Type': 'application/json',
                },
            });
            logger.info(`📤 Mensaje enviado a ${to} (Vía Kapso Cloud API)`);
        } else {
            // ── Enviar vía Kapso (Legacy/Respaldo sin ID de teléfono) ──
            const url = `https://app.kapso.ai/api/v1/whatsapp_messages`;
            const payload = {
                message: {
                    phone_number: to,
                    message_type: "text",
                    content: text,
                }
            };

            await axios.post(url, payload, {
                headers: {
                    'X-API-Key': KAPSO_API_KEY,
                    'Content-Type': 'application/json',
                },
            });
            logger.info(`📤 Mensaje enviado a ${to} (Vía Kapso Legacy API)`);
        }
    } catch (error) {
        logger.error('Error al enviar mensaje:', error.response?.data || error.message);
    }
}