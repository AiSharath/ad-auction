class PriorityQueue{
    constructor(){
        this.heap=[]
    }

    size(){
        return this.heap.length;
    }

    isEmpty(){
        return this.heap.length === 0;
    }

    peek(){
        return this.heap[0];
    }

    insert(bid){
        this.heap.push(bid)

        this.heapifyUp(this.heap.length-1)
    }

    heapifyUp(i){
        while(i>0){
            let pi=Math.floor((i-1)/2)

            if(this.heap[i]>this.heap[pi]){
                this.swap(i,pi)
                i=pi
            }
            else{
                break
            }
        }
    }
    swap(i,j){
        let temp=this.heap[i]
        this.heap[i]=this.heap[j]
        this.heap[j]=temp
    }

    extractMax(){
        if(this.isEmpty()) return null
        let max=this.peek()

        this.heap[0]=this.heap[this.size()-1]

        this.heap.pop()
        this.heapifyDown(0)

        return max
    }

    heapifyDown(i){
        while(true){
            let left=2*i+1
            let right=2*i+2

            let maxChild=left

            if(left>=this.size()) break

            if(right<this.size() && this.heap[left]<this.heap[right]){
                maxChild=right
                i=maxChild
            }

            if(this.heap[maxChild]>this.heap[i]){
                this.swap(i,maxChild)
            }else{
                break
            }
        }
    }
}

module.exports=PriorityQueue