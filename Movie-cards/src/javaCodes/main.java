import java.util.Scanner;
public class main {
    public static void main( String[] args){
        int[] arr = {2,3,54,5,6,7,8,8,9};
        Scanner sc= new Scanner(System.in);
        int k = 3;
        System.out.println(maxSubArray(arr, k));
        sc.close();
    }
    public static int maxSubArray( int[] arr, int k){
         int windowSum = 0;
         int maxSum = 0;
         //This is for the first fixed subarray
         for(int i = 0; i < k; i++){
            windowSum += arr[i];
         }
         maxSum = windowSum ;

         for(int i = k; i < arr.length; i++ ){
            windowSum += arr[i] - arr[i-k];
            maxSum = Math.max(maxSum, windowSum);
         }
         return maxSum;
    }
}