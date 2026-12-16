import java.util.*;

public class AlienDictionary {

    static String order(String[] words) {
        Map<Character, Set<Character>> graph = new LinkedHashMap<>();
        Map<Character, Integer> indegree = new LinkedHashMap<>();
        for (String w : words) {
            for (char c : w.toCharArray()) {
                graph.putIfAbsent(c, new HashSet<>());
                indegree.putIfAbsent(c, 0);
            }
        }

        for (int i = 0; i + 1 < words.length; i++) {
            String a = words[i];
            String b = words[i + 1];
            if (a.length() > b.length() && a.startsWith(b)) {
                return "";
            }
            int len = Math.min(a.length(), b.length());
            for (int j = 0; j < len; j++) {
                char x = a.charAt(j);
                char y = b.charAt(j);
                if (x != y) {
                    if (graph.get(x).add(y)) {
                        indegree.merge(y, 1, Integer::sum);
                    }
                    break;
                }
            }
        }

        Deque<Character> queue = new ArrayDeque<>();
        for (Map.Entry<Character, Integer> e : indegree.entrySet()) {
            if (e.getValue() == 0) {
                queue.add(e.getKey());
            }
        }

        StringBuilder sb = new StringBuilder();
        while (!queue.isEmpty()) {
            char c = queue.poll();
            sb.append(c);
            for (char next : graph.get(c)) {
                if (indegree.merge(next, -1, Integer::sum) == 0) {
                    queue.add(next);
                }
            }
        }

        return sb.length() == graph.size() ? sb.toString() : "";
    }

    public static void main(String[] args) {
        String[][] tests = {
            {"wrt", "wrf", "er", "ett", "rftt"},
            {"z", "x"},
            {"z", "x", "z"},
            {"abc", "ab"},
            {"abc"}
        };
        for (String[] t : tests) {
            System.out.println(Arrays.toString(t) + " -> \"" + order(t) + "\"");
        }
    }
}
