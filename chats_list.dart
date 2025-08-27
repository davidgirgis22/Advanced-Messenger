import 'package:flutter/material.dart';
import 'chat_room.dart';
import 'create_group.dart';

class ChatsListScreen extends StatelessWidget {
  const ChatsListScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final demos = [
      {'title': 'Alice', 'conversationId': 'demo-1'},
      {'title': 'Team Group', 'conversationId': 'demo-2'},
    ];

    return Scaffold(
      appBar: AppBar(title: const Text('Chats'), actions: [
        IconButton(
          icon: const Icon(Icons.group_add),
          onPressed: () async {
            final conv = await Navigator.push(context, MaterialPageRoute(builder: (_) => const CreateGroupScreen()));
            if (context.mounted && conv != null) {
              ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Group created')));
            }
          },
        )
      ]),
      body: ListView.builder(
        itemCount: demos.length,
        itemBuilder: (context, i) {
          final chat = demos[i];
          return ListTile(
            title: Text(chat['title'] as String),
            onTap: () {
              Navigator.push(context, MaterialPageRoute(
                builder: (_) => ChatRoomScreen(
                  title: chat['title'] as String,
                  conversationId: chat['conversationId'] as String,
                ),
              ));
            },
          );
        },
      ),
    );
  }
}