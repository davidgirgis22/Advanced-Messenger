import 'package:flutter/material.dart';
import '../services/api.dart';

class CreateGroupScreen extends StatefulWidget {
  const CreateGroupScreen({super.key});

  @override
  State<CreateGroupScreen> createState() => _CreateGroupScreenState();
}

class _CreateGroupScreenState extends State<CreateGroupScreen> {
  final _title = TextEditingController();
  bool _loading = false;
  String? _error;
  final api = Api();

  Future<void> _create() async {
    setState(() { _loading = true; _error = null; });
    try {
      final conv = await api.createConversation(title: _title.text.trim());
      if (!mounted) return;
      Navigator.of(context).pop(conv);
    } catch (e) {
      setState(() { _error = e.toString(); });
    } finally {
      setState(() { _loading = false; });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Create Group')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('Group name'),
            TextField(controller: _title, decoration: const InputDecoration(hintText: 'Project Alpha')), 
            const SizedBox(height: 16),
            if (_error != null) Text(_error!, style: const TextStyle(color: Colors.red)),
            const Spacer(),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: _loading ? null : _create,
                child: _loading ? const CircularProgressIndicator() : const Text('Create'),
              ),
            )
          ],
        ),
      ),
    );
  }
}