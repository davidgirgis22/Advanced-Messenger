import 'dart:convert';
import 'package:http/http.dart' as http;

class Api {
  final String baseUrl;
  Api({this.baseUrl = 'http://localhost:3000'});

  Future<Map<String, dynamic>> createConversation({required String title}) async {
    final res = await http.post(Uri.parse('$baseUrl/conversations'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'type': 'group', 'title': title, 'memberHandles': []}));
    if (res.statusCode >= 200 && res.statusCode < 300) {
      return jsonDecode(res.body);
    }
    throw Exception('Failed to create conversation: ${res.body}');
  }


  Future<Map<String, dynamic>> presign(String filename, {String? contentType}) async {
    final res = await http.post(Uri.parse('\$baseUrl/media/presign'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'filename': filename, 'contentType': contentType}));
    if (res.statusCode >= 200 && res.statusCode < 300) return jsonDecode(res.body) as Map<String, dynamic>;
    throw Exception('Failed to get presign');
  }

  Future<Map<String, dynamic>> sendMessageRest({required String conversationId, required String senderHandle, required String ciphertext, List<dynamic>? attachments}) async {
    final res = await http.post(Uri.parse('\$baseUrl/messages'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'conversationId': conversationId, 'senderHandle': senderHandle, 'ciphertext': ciphertext, 'attachments': attachments ?? []}));
    if (res.statusCode >= 200 && res.statusCode < 300) return jsonDecode(res.body) as Map<String, dynamic>;
    throw Exception('Failed to send message');
  }

  Future<List<dynamic>> listMessages(String convId) async {
    final res = await http.get(Uri.parse('$baseUrl/conversations/$convId/messages'));
    if (res.statusCode == 200) {
      return jsonDecode(res.body) as List<dynamic>;
    }
    throw Exception('Failed to list messages');
  }
}