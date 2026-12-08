
import java.util.*;

public class slidingWindow {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        String s = sc.nextLine();
        String p = sc.nextLine();

        slidingWindow obj = new slidingWindow();

        System.out.println(obj.findTheAnagrams(s, p));
        sc.close();
    }

    public List<Integer> findTheAnagrams(String s, String p) {

        ArrayList<Integer> list = new ArrayList<>();

        int n = s.length();
        int m = p.length();

        if (n < m) {
            return list;
        }

        int[] count = new int[26];

        // Store frequency of characters in p
        for (int i = 0; i < m; i++) {
            count[p.charAt(i) - 'a']++;
        }

        int left = 0;

        for (int i = 0; i < n; i++) {

            // Include the new character
            count[s.charAt(i) - 'a']--;

            // Shrink the window
            if (i - left + 1 > m) {

                count[s.charAt(left) - 'a']++;

                left++;
            }

            // Check window size
            if (i - left + 1 == m) {

                boolean isAnagram = true;

                for (int j = 0; j < 26; j++) {

                    if (count[j] != 0) {
                        isAnagram = false;
                        break;
                    }
                }

                if (isAnagram) {
                    list.add(left);
                }
            }
        }

        return list;
    }
}