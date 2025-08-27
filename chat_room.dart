import 'package:flutter/material.dart';
import 'package:web_socket_channel/web_socket_channel.dart';
import 'dart:convert';
import 'dart:io';
import 'package:image_picker/image_picker.dart';
import '../services/api.dart';
import 'package:http/http.dart' as http;

class ChatRoomScreen extends StatefulWidget {
  final String title;
  final String conversationId;
  const ChatRoomScreen({super.key, required this.title, required this.conversationId});

  @override
  State<ChatRoomScreen> createState() => _ChatRoomScreenState();
}

class _ChatRoomScreenState extends State<ChatRoomScreen> {
  late WebSocketChannel channel;
  final controller = TextEditingController();
  final api = Api();
  final picker = ImagePicker();
  final messages = <String>[];

  @override
  void initState() {
    super.initState();
    channel = WebSocketChannel.connect(Uri.parse('ws://localhost:3000/ws'));
    channel.sink.add(jsonEncode({'event': 'join_conversation', 'data': {'conversationId': widget.conversationId}}));
    channel.stream.listen((raw) {
      try {
        final m = jsonDecode(raw);
        if (m['text'] != null) {
          setState(() { messages.add(m['text']); });
        } else if (m['data']?['text'] != null) {
          setState(() { messages.add(m['data']['text']); });
        }
      } catch (_) {}
    });
  }

  @override
  void dispose() {
    channel.sink.close();
    super.dispose();
  }

  void sendMessage() {
    final text = controller.text.trim();
    if (text.isEmpty) return;
    channel.sink.add(jsonEncode({
      'event': 'send_message',
      'data': {
        'conversationId': widget.conversationId,
        'text': text,
        'senderHandle': 'demo-user',
      }
    }));
    controller.clear();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(widget.title)),
      body: Column(
        children: [
          Expanded(
            child: ListView.builder(
              itemCount: messages.length,
              itemBuilder: (_, i) => ListTile(title: Text(messages[i])),
            ),
          ),
          Row(
            children: [
              Expanded(
                child: Padding(
                  padding: const EdgeInsets.all(8.0),
                  child: TextField(
                    controller: controller,
                    decoration: const InputDecoration(hintText: 'Message'),
                    onSubmitted: (_) => sendMessage(),
                  ),
                ),
              ),
              IconButton(onPressed: sendMessage, icon: const Icon(Icons.send)),
            IconButton(onPressed: () async {
              final XFile? file = await picker.pickImage(source: ImageSource.gallery, maxWidth: 1600);
              if (file == null) return;
              try {
                final presign = await api.presign(file.name, contentType: 'image/jpeg');
                final uploadUrl = presign['uploadUrl'] as String;
                final key = presign['key'] as String;
                final contentType = presign['contentType'] as String;
                final bytes = await File(file.path).readAsBytes();
                final uploadRes = await http.put(Uri.parse(uploadUrl), body: bytes, headers: {'Content-Type': contentType});
                if (uploadRes.statusCode == 200 || uploadRes.statusCode == 201) {
                  await api.sendMessageRest(conversationId: widget.conversationId, senderHandle: 'demo-user', ciphertext: jsonEncode({'text': ''}), attachments: [{'key': key, 'contentType': contentType}]);
                  if (mounted) setState(() { messages.add('[image] ' + key); });
                } else {
                  if (mounted) ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Upload failed')));
                }
              } catch (e) {
                if (mounted) ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Upload error: \$e')));
              }
            }, icon: const Icon(Icons.attach_file))
            ],
          )
        ],
      ),
    );
  }
}