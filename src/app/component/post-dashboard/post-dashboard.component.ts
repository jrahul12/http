import { Component, OnInit } from '@angular/core';
import { PostService } from 'src/app/services/post.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

  postArr: any[] = [];

  constructor(private postService: PostService) { }

  ngOnInit(): void {
    this.postService.fetchALlPost().subscribe(res => {
      const data = res as { [key: string]: any };

      for (let key in data) {
        this.postArr.push({ id: key, ...data[key] });
      }
      console.log(this.postArr);
    });
  }
}
